/**
 * Sección de filtros del Dashboard
 */
import { useState } from 'react';
import { Filter, Calendar, MapPin, Building2, RefreshCw, Download, X } from 'lucide-react';
import { Button } from '../../../../components/ui';
import type { DashboardFilters, FilterOptions } from '../../../../features/dashboard/types/dashboard.types';

interface FiltersSectionProps {
  filters: DashboardFilters;
  filterOptions: FilterOptions | null;
  onFiltersChange: (filters: DashboardFilters) => void;
  onRefresh: () => void;
  onExport?: () => void;
  loading: boolean;
}

export const FiltersSection = ({
  filters,
  filterOptions,
  onFiltersChange,
  onRefresh,
  onExport,
  loading,
}: FiltersSectionProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleDatePreset = (preset: 'today' | 'week' | 'month' | 'quarter') => {
    const today = new Date();
    let startDate = new Date();

    switch (preset) {
      case 'today':
        startDate = today;
        break;
      case 'week':
        startDate.setDate(today.getDate() - 7);
        break;
      case 'month':
        startDate.setMonth(today.getMonth() - 1);
        break;
      case 'quarter':
        startDate.setMonth(today.getMonth() - 3);
        break;
    }

    onFiltersChange({
      ...filters,
      startDate: startDate.toISOString().split('T')[0],
      endDate: today.toISOString().split('T')[0],
    });
  };

  const handleClearFilters = () => {
    onFiltersChange({});
  };

  const hasActiveFilters =
    filters.startDate || filters.endDate || filters.distrito || filters.cope;

  return (
    <div className="bg-white rounded-xl border border-slate-200">
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-slate-900"
          >
            <Filter className="w-4 h-4" />
            <span>Filtros</span>
            {hasActiveFilters && (
              <span className="px-1.5 py-0.5 text-xs bg-slate-900 text-white rounded-full">
                {Object.values(filters).filter(Boolean).length}
              </span>
            )}
          </button>

          {/* Quick date presets */}
          <div className="hidden md:flex items-center gap-1 border-l border-slate-200 pl-4">
            {['today', 'week', 'month', 'quarter'].map((preset) => (
              <button
                key={preset}
                onClick={() => handleDatePreset(preset as any)}
                className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
              >
                {preset === 'today' && 'Hoy'}
                {preset === 'week' && '7 días'}
                {preset === 'month' && '30 días'}
                {preset === 'quarter' && '90 días'}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <button
              onClick={handleClearFilters}
              className="flex items-center gap-1 px-2 py-1 text-xs text-slate-500 hover:text-slate-700"
            >
              <X className="w-3 h-3" />
              Limpiar
            </button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={onRefresh}
            leftIcon={<RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />}
          >
            <span className="hidden sm:inline">Actualizar</span>
          </Button>
          {onExport && (
            <Button
              variant="secondary"
              size="sm"
              onClick={onExport}
              leftIcon={<Download className="w-4 h-4" />}
            >
              <span className="hidden sm:inline">Exportar</span>
            </Button>
          )}
        </div>
      </div>

      {isExpanded && (
        <div className="p-4 pt-0 border-t border-slate-100 mt-2">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Fecha inicio */}
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                <Calendar className="w-3 h-3 inline mr-1" />
                Fecha inicio
              </label>
              <input
                type="date"
                value={filters.startDate || ''}
                onChange={(e) => onFiltersChange({ ...filters, startDate: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
              />
            </div>

            {/* Fecha fin */}
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                <Calendar className="w-3 h-3 inline mr-1" />
                Fecha fin
              </label>
              <input
                type="date"
                value={filters.endDate || ''}
                onChange={(e) => onFiltersChange({ ...filters, endDate: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
              />
            </div>

            {/* Distrito */}
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                <MapPin className="w-3 h-3 inline mr-1" />
                Distrito
              </label>
              <select
                value={filters.distrito || ''}
                onChange={(e) => onFiltersChange({ ...filters, distrito: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
              >
                <option value="">Todos los distritos</option>
                {filterOptions?.districts.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            {/* COPE */}
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                <Building2 className="w-3 h-3 inline mr-1" />
                COPE
              </label>
              <select
                value={filters.cope || ''}
                onChange={(e) => onFiltersChange({ ...filters, cope: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
              >
                <option value="">Todos los COPEs</option>
                {filterOptions?.copes.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
