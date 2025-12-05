interface KPICardsProps {
  total: number;
  count: number;
  categoriesCount: number;
}

export default function KPICards({ total, count, categoriesCount }: KPICardsProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      <div className="bg-dark-surface rounded-2xl p-6 border border-dark-surface2">
        <div className="text-sm text-neutral-light opacity-80 mb-2">Total Geral</div>
        <div className="text-3xl font-bold text-neon">{formatCurrency(total)}</div>
      </div>

      <div className="bg-dark-surface rounded-2xl p-6 border border-dark-surface2">
        <div className="text-sm text-neutral-light opacity-80 mb-2">Lançamentos</div>
        <div className="text-3xl font-bold text-neon">{count}</div>
      </div>

      <div className="bg-dark-surface rounded-2xl p-6 border border-dark-surface2">
        <div className="text-sm text-neutral-light opacity-80 mb-2">Categorias</div>
        <div className="text-3xl font-bold text-neon">{categoriesCount}</div>
      </div>
    </div>
  );
}

