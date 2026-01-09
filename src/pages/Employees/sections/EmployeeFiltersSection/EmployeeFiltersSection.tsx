import { Search, Filter, X } from 'lucide-react';
import type { EmployeeFilters, Employee } from '../../../../features/employees/types/employee.types';

interface EmployeeFiltersSectionProps {
  filters: EmployeeFilters;
  onFiltersChange: (filters: EmployeeFilters) => void;
  supervisors: Employee[];
  divisions: string[];
  areas: string[];
  onDivisionChange: (division: string) => void;
}

export const EmployeeFiltersSection = ({
  filters,
  onFiltersChange,
  supervisors,
  divisions,
  areas,
  onDivisionChange
}: EmployeeFiltersSectionProps) => {
  const hasActiveFilters = Object.values(filters).some(v => v !== undefined && v !== '');

  const clearFilters = () => {
    onFiltersChange({});
  };

  const updateFilter = (key: keyof EmployeeFilters, value: any) => {
    const newFilters = { ...filters };
    if (value === '' || value === undefined) {
      delete newFilters[key];
    } else {
      newFilters[key] = value;
    }
    onFiltersChange(newFilters);
  };

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
      <div className="flex items-center gap-2 mb-4">
        <Filter size={18} className="text-slate-500" />
        <span className="font-medium text-slate-700">Filtros</span>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="ml-auto text-sm text-slate-500 hover:text-slate-700 flex items-center gap-1"
          >
            <X size={14} />
            Limpiar
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        {/* Búsqueda */}
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar..."
            value={filters.search || ''}
            onChange={(e) => updateFilter('search', e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-slate-900 focus:border-transparent"
          />
        </div>

        {/* Tipo */}
        <select
          value={filters.employee_type || ''}
          onChange={(e) => updateFilter('employee_type', e.target.value)}
          className="w-full px-4 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-slate-900 focus:border-transparent"
        >
          <option value="">Todos los tipos</option>
          <option value="TECNICO">Técnicos</option>
          <option value="SUPERVISOR">Supervisores</option>
        </select>

        {/* División */}
        <select
          value={filters.division || ''}
          onChange={(e) => {
            updateFilter('division', e.target.value);
            updateFilter('area', '');
            onDivisionChange(e.target.value);
          }}
          className="w-full px-4 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-slate-900 focus:border-transparent"
        >
          <option value="">Todas las divisiones</option>
          {divisions.map(div => (
            <option key={div} value={div}>{div}</option>
          ))}
        </select>

        {/* Área */}
        <select
          value={filters.area || ''}
          onChange={(e) => updateFilter('area', e.target.value)}
          className="w-full px-4 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-slate-900 focus:border-transparent"
          disabled={!filters.division}
        >
          <option value="">Todas las áreas</option>
          {areas.map(area => (
            <option key={area} value={area}>{area}</option>
          ))}
        </select>

        {/* Supervisor */}
        <select
          value={filters.supervisor_id || ''}
          onChange={(e) => updateFilter('supervisor_id', e.target.value ? Number(e.target.value) : undefined)}
          className="w-full px-4 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-slate-900 focus:border-transparent"
        >
          <option value="">Todos los supervisores</option>
          {supervisors.map(sup => (
            <option key={sup.employee_id} value={sup.employee_id}>{sup.full_name}</option>
          ))}
        </select>

        {/* Acceso */}
        <select
          value={filters.has_user_access === undefined ? '' : String(filters.has_user_access)}
          onChange={(e) => updateFilter('has_user_access', e.target.value === '' ? undefined : e.target.value === 'true')}
          className="w-full px-4 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-slate-900 focus:border-transparent"
        >
          <option value="">Acceso: Todos</option>
          <option value="true">Con acceso</option>
          <option value="false">Sin acceso</option>
        </select>
      </div>
    </div>
  );
};
