import { Router } from 'express';
import { z } from 'zod';
import { AuthRequest } from '../middleware/auth';
import { supabaseAdmin } from '../index';
import { exportToExcel } from '../services/excelExport';

export const expensesRouter = Router();

// Schema de validação para query params
const expensesQuerySchema = z.object({
  base: z.string().optional(),
  from: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  to: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  category: z.string().max(20).optional(),
  q: z.string().optional(),
  page: z.string().regex(/^\d+$/).transform(Number).optional(),
  pageSize: z.string().regex(/^\d+$/).transform(Number).optional()
});

// GET /expenses - Listar despesas com filtros
expensesRouter.get('/', async (req: AuthRequest, res) => {
  try {
    const userId = req.userId!;
    const queryParams = expensesQuerySchema.parse(req.query);

    let query = supabaseAdmin
      .from('expenses')
      .select('*', { count: 'exact' })
      .eq('user_id', userId)
      .order('date', { ascending: false });

    // Aplicar filtros
    if (queryParams.base) {
      query = query.eq('base', queryParams.base);
    }

    if (queryParams.from) {
      query = query.gte('date', queryParams.from);
    }

    if (queryParams.to) {
      query = query.lte('date', queryParams.to);
    }

    if (queryParams.category) {
      query = query.eq('category_code', queryParams.category);
    }

    if (queryParams.q) {
      query = query.ilike('description', `%${queryParams.q}%`);
    }

    // Paginação
    const page = queryParams.page ?? 1;
    const pageSize = queryParams.pageSize ?? 50;
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    query = query.range(from, to);

    const { data, error, count } = await query;

    if (error) {
      throw error;
    }

    res.json({
      data: data || [],
      pagination: {
        page,
        pageSize,
        total: count || 0,
        totalPages: Math.ceil((count || 0) / pageSize)
      }
    });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Parâmetros inválidos', details: error.errors });
    }
    console.error('Erro ao buscar despesas:', error);
    res.status(500).json({ error: 'Erro ao buscar despesas' });
  }
});

// GET /expenses/summary - Resumo por base
expensesRouter.get('/summary', async (req: AuthRequest, res) => {
  try {
    const userId = req.userId!;
    const queryParams = expensesQuerySchema.pick({
      base: true,
      from: true,
      to: true,
      category: true,
      q: true
    }).parse(req.query);

    let query = supabaseAdmin
      .from('expenses')
      .select('base, amount')
      .eq('user_id', userId);

    // Aplicar mesmos filtros
    if (queryParams.base) {
      query = query.eq('base', queryParams.base);
    }

    if (queryParams.from) {
      query = query.gte('date', queryParams.from);
    }

    if (queryParams.to) {
      query = query.lte('date', queryParams.to);
    }

    if (queryParams.category) {
      query = query.eq('category_code', queryParams.category);
    }

    if (queryParams.q) {
      query = query.ilike('description', `%${queryParams.q}%`);
    }

    const { data, error } = await query;

    if (error) {
      throw error;
    }

    // Agrupar por base
    const summary: Record<string, number> = {};
    let total = 0;

    (data || []).forEach((expense: any) => {
      const base = expense.base;
      const amount = parseFloat(expense.amount);
      
      if (!summary[base]) {
        summary[base] = 0;
      }
      
      summary[base] += amount;
      total += amount;
    });

    // Converter para array
    const bases = Object.entries(summary).map(([base, total]) => ({
      base,
      total: Number(total.toFixed(2))
    }));

    res.json({
      bases,
      total: Number(total.toFixed(2))
    });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Parâmetros inválidos', details: error.errors });
    }
    console.error('Erro ao buscar resumo:', error);
    res.status(500).json({ error: 'Erro ao buscar resumo' });
  }
});

// GET /expenses/export.xlsx - Exportar para Excel
expensesRouter.get('/export.xlsx', async (req: AuthRequest, res) => {
  try {
    const userId = req.userId!;
    const queryParams = expensesQuerySchema.pick({
      base: true,
      from: true,
      to: true,
      category: true,
      q: true
    }).parse(req.query);

    // Buscar todas as despesas (sem paginação)
    let query = supabaseAdmin
      .from('expenses')
      .select('*')
      .eq('user_id', userId)
      .order('date', { ascending: false });

    // Aplicar filtros
    if (queryParams.base) {
      query = query.eq('base', queryParams.base);
    }

    if (queryParams.from) {
      query = query.gte('date', queryParams.from);
    }

    if (queryParams.to) {
      query = query.lte('date', queryParams.to);
    }

    if (queryParams.category) {
      query = query.eq('category_code', queryParams.category);
    }

    if (queryParams.q) {
      query = query.ilike('description', `%${queryParams.q}%`);
    }

    const { data, error } = await query;

    if (error) {
      throw error;
    }

    // Gerar Excel
    const buffer = await exportToExcel(data || []);

    // Definir headers para download
    const filename = `despesas_${new Date().toISOString().split('T')[0]}.xlsx`;
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    
    res.send(buffer);
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Parâmetros inválidos', details: error.errors });
    }
    console.error('Erro ao exportar Excel:', error);
    res.status(500).json({ error: 'Erro ao exportar Excel' });
  }
});

