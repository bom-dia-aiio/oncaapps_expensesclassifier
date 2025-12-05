import { BaseSummary } from '../lib/api';

interface CategorySummaryListProps {
  summary: BaseSummary[];
}

export default function CategorySummaryList({ summary }: CategorySummaryListProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  if (summary.length === 0) {
    return null;
  }

  return (
    <div className="bg-dark-surface rounded-2xl p-6 mb-6 border border-dark-surface2">
      <h2 className="text-xl font-display font-semibold text-neon mb-4">
        Resumo por Base
      </h2>
      <div className="flex flex-wrap gap-3">
        {summary.map((item) => (
          <div
            key={item.base}
            className="px-4 py-2 bg-dark-surface2 border border-neon/30 rounded-xl"
          >
            <span className="text-neutral-light text-sm">{item.base}:</span>
            <span className="text-neon font-semibold ml-2">
              {formatCurrency(item.total)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

