import { Expense } from '../lib/api';

interface ExpensesTableProps {
  expenses: Expense[];
  loading: boolean;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function ExpensesTable({
  expenses,
  loading,
  page,
  totalPages,
  onPageChange,
}: ExpensesTableProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('pt-BR');
  };

  if (loading) {
    return (
      <div className="bg-dark-surface rounded-2xl p-8 border border-dark-surface2 text-center">
        <div className="text-neon">Carregando...</div>
      </div>
    );
  }

  if (expenses.length === 0) {
    return (
      <div className="bg-dark-surface rounded-2xl p-8 border border-dark-surface2 text-center">
        <div className="text-neutral-light opacity-80">Nenhuma despesa encontrada</div>
      </div>
    );
  }

  return (
    <div className="bg-dark-surface rounded-2xl border border-dark-surface2 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-dark-surface2 border-b border-dark-surface2">
              <th className="px-6 py-4 text-left text-sm font-semibold text-neon">Base</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-neon">Data</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-neon">Categoria</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-neon">Descrição</th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-neon">Valor</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense) => (
              <tr
                key={expense.id}
                className="border-b border-dark-surface2 hover:bg-dark-surface2/50 transition-colors"
              >
                <td className="px-6 py-4 text-neutral-light">{expense.base}</td>
                <td className="px-6 py-4 text-neutral-light">{formatDate(expense.date)}</td>
                <td className="px-6 py-4 text-neutral-light">{expense.category_code}</td>
                <td className="px-6 py-4 text-neutral-light">{expense.description}</td>
                <td className="px-6 py-4 text-right text-neon font-semibold">
                  {formatCurrency(expense.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Paginação */}
      {totalPages > 1 && (
        <div className="px-6 py-4 border-t border-dark-surface2 flex items-center justify-between">
          <div className="text-sm text-neutral-light opacity-80">
            Página {page} de {totalPages}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => onPageChange(page - 1)}
              disabled={page === 1}
              className="px-4 py-2 bg-dark-surface2 border border-dark-surface2 rounded-xl text-neutral-light hover:border-neon disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Anterior
            </button>
            <button
              onClick={() => onPageChange(page + 1)}
              disabled={page === totalPages}
              className="px-4 py-2 bg-dark-surface2 border border-dark-surface2 rounded-xl text-neutral-light hover:border-neon disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Próxima
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

