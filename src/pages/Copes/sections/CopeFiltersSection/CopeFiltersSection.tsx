import { useState } from 'react';
import { Search, Filter, X } from 'lucide-react';
import { Card, Button } from '../../../../components/ui';
import type { CopeFilters, CopeCatalogs } from '../../../../features/copes/types/cope.types';

interface Props {
  filters: CopeFilters;
  catalogs: CopeCatalogs | null;
  onFiltersChange: (filters: CopeFilters) => void;
}

export const CopeFiltersSection = ({ filters, catalogs, onFiltersChange }: Props) => {
  const [search, setSearch] = useState(filters.search || '');
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onFiltersChange({ ...filters, search });
  };

  const handleFilterChange = (key: keyof CopeFilters, value: string) => {
    onFiltersChange({ ...filters, [key]: value || undefined });
  };

  const clearFilters = () => {
    setSearch('');
    onFiltersChange({});
  };

  const hasActiveFilters = Object.values(filters).some(v => v !== undefined && v !== '');

  return (
    <Card padding="md">
      <div className="space-y-4">
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar por CT, siglas, ciudad..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 focus:border-transparent"
            />
          </div>
          <Button type="submit">Buscar</Button>
          <Button type="button" variant="secondary" onClick={() => setShowAdvanced(!showAdvanced)}>
            <Filter size={16} />
          </Button>
          {hasActiveFilters && (
            <Button type="button" variant="ghost" onClick={clearFilters}>
              <X size={16} />
            </Button>
          )}
        </form>

        {showAdvanced && catalogs && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-slate-200">
            <select
              value={filters.is_active === undefined ? '' : String(filters.is_active)}
              onChange={(e) => handleFilterChange('is_active', e.target.value)}
              className="px-3 py-2 border border-slate-200 rounded-xl"
            >
              <option value="">Todos los estados</option>
              <option value="true">Activos</option>
              <option value="false">Inactivos</option>
            </select>

            <select
              value={filters.direccion || ''}
              onChange={(e) => handleFilterChange('direccion', e.target.value)}
              className="px-3 py-2 border border-slate-200 rounded-xl"
            >
              <option value="">Todas las direcciones</option>
              {catalogs.direcciones.map(d => <option key={d} value={d}>{d}</option>)}
            </select>

            <select
              value={filters.nom_division || ''}
              onChange={(e) => handleFilterChange('nom_division', e.target.value)}
              className="px-3 py-2 border border-slate-200 rounded-xl"
            >
              <option value="">Todas las divisiones</option>
              {catalogs.divisiones.map(d => <option key={d} value={d}>{d}</option>)}
            </select>

            <select
              value={filters.area || ''}
              onChange={(e) => handleFilterChange('area', e.target.value)}
              className="px-3 py-2 border border-slate-200 rounded-xl"
            >
              <option value="">Todas las áreas</option>
              {catalogs.areas.map(a => <option key={a} value={a}>{a}</option>)}
            </select>

            <select
              value={filters.almacen || ''}
              onChange={(e) => handleFilterChange('almacen', e.target.value)}
              className="px-3 py-2 border border-slate-200 rounded-xl"
            >
              <option value="">Todos los almacenes</option>
              {catalogs.almacenes.map(a => <option key={a} value={a}>{a}</option>)}
            </select>

            <select
              value={filters.division_pic || ''}
              onChange={(e) => handleFilterChange('division_pic', e.target.value)}
              className="px-3 py-2 border border-slate-200 rounded-xl"
            >
              <option value="">División PIC</option>
              {catalogs.division_pic.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        )}
      </div>
    </Card>
  );
};
