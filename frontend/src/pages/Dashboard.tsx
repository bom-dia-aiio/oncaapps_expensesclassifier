import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useNavigate } from 'react-router-dom';
import { expensesApi, Expense, BaseSummary } from '../lib/api';
import Filters from '../components/Filters';
import KPICards from '../components/KPICards';
import CategorySummaryList from '../components/CategorySummaryList';
import ExpensesTable from '../components/ExpensesTable';
import ExportButton from '../components/ExportButton';

export default function Dashboard() {
  const navigate = useNavigate();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [summary, setSummary] = useState<BaseSummary[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  // Filtros
  const [filters, setFilters] = useState({
    base: '',
    from: '',
    to: '',
    category: '',
    q: '',
  });

  const loadData = async () => {
    setLoading(true);
    setError(null);

    try {
      const [expensesResponse, summaryResponse] = await Promise.all([
        expensesApi.getExpenses({ ...filters, page, pageSize: 50 }),
        expensesApi.getSummary(filters),
      ]);

      setExpenses(expensesResponse.data);
      setSummary(summaryResponse.bases);
      setTotal(summaryResponse.total);
      setTotalPages(expensesResponse.pagination.totalPages);
      setTotalCount(expensesResponse.pagination.total);
    } catch (err: any) {
      setError(err.message || 'Erro ao carregar dados');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [filters, page]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  const handleFilterChange = (newFilters: typeof filters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const handleExport = async () => {
    try {
      const blob = await expensesApi.exportExcel(filters);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `despesas_${new Date().toISOString().split('T')[0]}.xlsx`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err: any) {
      alert('Erro ao exportar: ' + (err.message || 'Erro desconhecido'));
    }
  };

  return (
    <div className="min-h-screen bg-dark-deep">
      {/* Header */}
      <header className="bg-dark-surface border-b border-dark-surface2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-display font-bold text-neon">
              Despesas Classificadas
            </h1>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-neutral-light hover:text-neon transition-colors"
            >
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filtros */}
        <Filters filters={filters} onFilterChange={handleFilterChange} />

        {/* Botão de Exportar */}
        <div className="mb-6 flex justify-end">
          <ExportButton onExport={handleExport} />
        </div>

        {/* KPIs */}
        <KPICards
          total={total}
          count={totalCount}
          categoriesCount={new Set(expenses.map(e => e.category_code)).size}
        />

        {/* Resumo por Categoria */}
        <CategorySummaryList summary={summary} />

        {/* Tabela de Despesas */}
        {error ? (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-xl">
            {error}
          </div>
        ) : (
          <ExpensesTable
            expenses={expenses}
            loading={loading}
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        )}
      </main>
    </div>
  );
}

