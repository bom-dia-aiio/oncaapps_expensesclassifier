import axios from 'axios';
import { supabase } from './supabaseClient';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_URL,
});

// Interceptor para adicionar token de autenticação
api.interceptors.request.use(async (config) => {
  const { data: { session } } = await supabase.auth.getSession();
  
  if (session?.access_token) {
    config.headers.Authorization = `Bearer ${session.access_token}`;
  }
  
  return config;
});

export interface Expense {
  id: string;
  base: string;
  date: string;
  category_code: string;
  description: string;
  amount: number;
  created_at: string;
  updated_at: string;
}

export interface ExpensesResponse {
  data: Expense[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

export interface BaseSummary {
  base: string;
  total: number;
}

export interface SummaryResponse {
  bases: BaseSummary[];
  total: number;
}

export interface ExpensesFilters {
  base?: string;
  from?: string;
  to?: string;
  category?: string;
  q?: string;
  page?: number;
  pageSize?: number;
}

export const expensesApi = {
  getExpenses: async (filters: ExpensesFilters = {}): Promise<ExpensesResponse> => {
    const params = new URLSearchParams();
    
    if (filters.base) params.append('base', filters.base);
    if (filters.from) params.append('from', filters.from);
    if (filters.to) params.append('to', filters.to);
    if (filters.category) params.append('category', filters.category);
    if (filters.q) params.append('q', filters.q);
    if (filters.page) params.append('page', filters.page.toString());
    if (filters.pageSize) params.append('pageSize', filters.pageSize.toString());

    const response = await api.get<ExpensesResponse>(`/expenses?${params.toString()}`);
    return response.data;
  },

  getSummary: async (filters: Omit<ExpensesFilters, 'page' | 'pageSize'> = {}): Promise<SummaryResponse> => {
    const params = new URLSearchParams();
    
    if (filters.base) params.append('base', filters.base);
    if (filters.from) params.append('from', filters.from);
    if (filters.to) params.append('to', filters.to);
    if (filters.category) params.append('category', filters.category);
    if (filters.q) params.append('q', filters.q);

    const response = await api.get<SummaryResponse>(`/expenses/summary?${params.toString()}`);
    return response.data;
  },

  exportExcel: async (filters: Omit<ExpensesFilters, 'page' | 'pageSize'> = {}): Promise<Blob> => {
    const params = new URLSearchParams();
    
    if (filters.base) params.append('base', filters.base);
    if (filters.from) params.append('from', filters.from);
    if (filters.to) params.append('to', filters.to);
    if (filters.category) params.append('category', filters.category);
    if (filters.q) params.append('q', filters.q);

    const response = await api.get(`/expenses/export.xlsx?${params.toString()}`, {
      responseType: 'blob',
    });
    
    return response.data;
  },
};

