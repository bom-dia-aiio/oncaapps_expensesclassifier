import { useState } from 'react';

interface FiltersProps {
  filters: {
    base: string;
    from: string;
    to: string;
    category: string;
    q: string;
  };
  onFilterChange: (filters: FiltersProps['filters']) => void;
}

export default function Filters({ filters, onFilterChange }: FiltersProps) {
  const [localFilters, setLocalFilters] = useState(filters);

  const handleChange = (key: keyof typeof localFilters, value: string) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleClear = () => {
    const cleared = {
      base: '',
      from: '',
      to: '',
      category: '',
      q: '',
    };
    setLocalFilters(cleared);
    onFilterChange(cleared);
  };

  return (
    <div className="bg-dark-surface rounded-2xl p-6 mb-6 border border-dark-surface2">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div>
          <label className="block text-sm font-medium text-neutral-light mb-2">
            Base
          </label>
          <input
            type="text"
            value={localFilters.base}
            onChange={(e) => handleChange('base', e.target.value)}
            placeholder="Ex: Perigara"
            className="w-full px-4 py-2 bg-dark-surface2 border border-dark-surface2 rounded-xl text-neutral-light placeholder-gray-500 focus:outline-none focus:border-neon focus:ring-2 focus:ring-neon/20 transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-light mb-2">
            De
          </label>
          <input
            type="date"
            value={localFilters.from}
            onChange={(e) => handleChange('from', e.target.value)}
            className="w-full px-4 py-2 bg-dark-surface2 border border-dark-surface2 rounded-xl text-neutral-light focus:outline-none focus:border-neon focus:ring-2 focus:ring-neon/20 transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-light mb-2">
            Até
          </label>
          <input
            type="date"
            value={localFilters.to}
            onChange={(e) => handleChange('to', e.target.value)}
            className="w-full px-4 py-2 bg-dark-surface2 border border-dark-surface2 rounded-xl text-neutral-light focus:outline-none focus:border-neon focus:ring-2 focus:ring-neon/20 transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-light mb-2">
            Categoria
          </label>
          <input
            type="text"
            value={localFilters.category}
            onChange={(e) => handleChange('category', e.target.value)}
            placeholder="Ex: COD"
            maxLength={20}
            className="w-full px-4 py-2 bg-dark-surface2 border border-dark-surface2 rounded-xl text-neutral-light placeholder-gray-500 focus:outline-none focus:border-neon focus:ring-2 focus:ring-neon/20 transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-light mb-2">
            Buscar
          </label>
          <input
            type="text"
            value={localFilters.q}
            onChange={(e) => handleChange('q', e.target.value)}
            placeholder="Descrição..."
            className="w-full px-4 py-2 bg-dark-surface2 border border-dark-surface2 rounded-xl text-neutral-light placeholder-gray-500 focus:outline-none focus:border-neon focus:ring-2 focus:ring-neon/20 transition-all"
          />
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <button
          onClick={handleClear}
          className="px-4 py-2 text-neutral-light hover:text-neon transition-colors text-sm"
        >
          Limpar filtros
        </button>
      </div>
    </div>
  );
}

