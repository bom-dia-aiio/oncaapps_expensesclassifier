import ExcelJS from 'exceljs';

export interface Expense {
  id: string;
  base: string;
  date: string;
  category_code: string;
  description: string;
  amount: number | string;
}

export async function exportToExcel(expenses: Expense[]): Promise<Buffer> {
  const workbook = new ExcelJS.Workbook();
  
  // Aba 1: Despesas
  const expensesSheet = workbook.addWorksheet('Despesas');
  
  // Cabeçalhos
  expensesSheet.columns = [
    { header: 'Base', key: 'base', width: 15 },
    { header: 'Data', key: 'date', width: 12 },
    { header: 'Categoria', key: 'category_code', width: 15 },
    { header: 'Descrição', key: 'description', width: 40 },
    { header: 'Valor', key: 'amount', width: 15 }
  ];

  // Estilizar cabeçalho
  const headerRow = expensesSheet.getRow(1);
  headerRow.font = { bold: true, color: { argb: 'FFFFFFFF' } };
  headerRow.fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FFC6F366' }
  };
  headerRow.alignment = { vertical: 'middle', horizontal: 'center' };

  // Adicionar dados
  expenses.forEach((expense) => {
    expensesSheet.addRow({
      base: expense.base,
      date: expense.date,
      category_code: expense.category_code,
      description: expense.description,
      amount: typeof expense.amount === 'string' ? parseFloat(expense.amount) : expense.amount
    });
  });

  // Formatar coluna de valor como moeda
  expensesSheet.getColumn('amount').numFmt = 'R$ #,##0.00';

  // Adicionar linha de total
  const totalRow = expensesSheet.addRow({});
  totalRow.getCell('description').value = 'TOTAL GERAL';
  totalRow.getCell('description').font = { bold: true };
  totalRow.getCell('amount').value = {
    formula: `SUM(E2:E${expenses.length + 1})`
  };
  totalRow.getCell('amount').numFmt = 'R$ #,##0.00';
  totalRow.getCell('amount').font = { bold: true };

  // Aba 2: Resumo por Base
  const summarySheet = workbook.addWorksheet('Resumo por Base');
  
  summarySheet.columns = [
    { header: 'Base', key: 'base', width: 20 },
    { header: 'Total', key: 'total', width: 15 }
  ];

  // Estilizar cabeçalho do resumo
  const summaryHeaderRow = summarySheet.getRow(1);
  summaryHeaderRow.font = { bold: true, color: { argb: 'FFFFFFFF' } };
  summaryHeaderRow.fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FFC6F366' }
  };
  summaryHeaderRow.alignment = { vertical: 'middle', horizontal: 'center' };

  // Agrupar por base
  const baseTotals: Record<string, number> = {};
  expenses.forEach((expense) => {
    const base = expense.base;
    const amount = typeof expense.amount === 'string' ? parseFloat(expense.amount) : expense.amount;
    
    if (!baseTotals[base]) {
      baseTotals[base] = 0;
    }
    
    baseTotals[base] += amount;
  });

  // Adicionar linhas de resumo
  Object.entries(baseTotals)
    .sort(([, a], [, b]) => b - a)
    .forEach(([base, total]) => {
      summarySheet.addRow({
        base,
        total: Number(total.toFixed(2))
      });
    });

  // Formatar coluna de total
  summarySheet.getColumn('total').numFmt = 'R$ #,##0.00';

  // Adicionar linha de total geral
  const summaryTotalRow = summarySheet.addRow({});
  summaryTotalRow.getCell('base').value = 'TOTAL GERAL';
  summaryTotalRow.getCell('base').font = { bold: true };
  summaryTotalRow.getCell('total').value = {
    formula: `SUM(B2:B${Object.keys(baseTotals).length + 1})`
  };
  summaryTotalRow.getCell('total').numFmt = 'R$ #,##0.00';
  summaryTotalRow.getCell('total').font = { bold: true };

  // Gerar buffer
  const buffer = await workbook.xlsx.writeBuffer();
  return Buffer.from(buffer);
}

