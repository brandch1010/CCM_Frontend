/**
 * Sección de lista de COPEs con búsqueda, filtros, ordenamiento y paginación
 */
import { useState, useMemo } from 'react';
import {
  Edit2,
  Trash2,
  Power,
  PowerOff,
  Eye,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ArrowUpDown,
} from 'lucide-react';
import type { CopeResponse } from '../../../../features/copes/types/cope.types';

interface CopeListSectionProps {
  copes: CopeResponse[];
  loading: boolean;
  onEdit: (cope: CopeResponse) => void;
  onView: (cope: CopeResponse) => void;
  onDelete: (id: number) => void;
  onToggleStatus: (cope: CopeResponse) => void;
  search?: string;
  filters?: Partial<{
    is_active?: boolean;
    direccion?: string;
    nom_division?: string;
    area?: string;
    almacen?: string;
    division_pic?: string;
  }>;
}

const PAGE_SIZE_OPTIONS = [20, 35, 50, 100] as const;
type PageSize = typeof PAGE_SIZE_OPTIONS[number] | 'all';

type SortKey = 'ct_telmex_rosalba' | 'siglas_ct' | 'ciudad' | 'area' | 'nom_division' | 'is_active';
type SortOrder = 'asc' | 'desc';

export const CopeListSection = ({
  copes,
  loading,
  onEdit,
  onView,
  onDelete,
  onToggleStatus,
  search = '',
  filters = {},
}: CopeListSectionProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState<PageSize>(20);
  const [sortKey, setSortKey] = useState<SortKey | null>(null);
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

  // Filtrado + Búsqueda + Ordenamiento con useMemo para rendimiento
  const filteredAndSortedCopes = useMemo(() => {
    let result = [...copes];

    // 1. Búsqueda global
    if (search.trim()) {
      const lowerSearch = search.toLowerCase();
      result = result.filter(
        (cope) =>
          cope.ct_telmex_rosalba?.toLowerCase().includes(lowerSearch) ||
          cope.siglas_ct?.toLowerCase().includes(lowerSearch) ||
          cope.centro_trabajo?.toLowerCase().includes(lowerSearch) ||
          (cope.ciudad || '').toLowerCase().includes(lowerSearch)
      );
    }

    // 2. Filtros avanzados
    if (filters.is_active !== undefined) {
      result = result.filter((cope) => cope.is_active === filters.is_active);
    }
    if (filters.direccion) {
      result = result.filter((cope) => cope.direccion === filters.direccion);
    }
    if (filters.nom_division) {
      result = result.filter((cope) => cope.nom_division === filters.nom_division);
    }
    if (filters.area) {
      result = result.filter((cope) => cope.area === filters.area);
    }
    if (filters.division_pic) {
      result = result.filter((cope) => cope.division_pic === filters.division_pic);
    }

    // 3. Ordenamiento
    if (sortKey) {
      result.sort((a, b) => {
        let aValue: any = a[sortKey];
        let bValue: any = b[sortKey];

        // Normalización básica
        if (typeof aValue === 'string') aValue = aValue.toLowerCase();
        if (typeof bValue === 'string') bValue = bValue.toLowerCase();

        if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [copes, search, filters, sortKey, sortOrder]);

  // Paginación
  const itemsPerPage = pageSize === 'all' ? filteredAndSortedCopes.length : pageSize;
  const totalPages = Math.ceil(filteredAndSortedCopes.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, filteredAndSortedCopes.length);
  const currentCopes = filteredAndSortedCopes.slice(startIndex, endIndex);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
    setCurrentPage(1);
  };

  const handlePageSizeChange = (newSize: PageSize) => {
    setPageSize(newSize);
    setCurrentPage(1);
  };

  const goToPreviousPage = () => currentPage > 1 && setCurrentPage(currentPage - 1);
  const goToNextPage = () => currentPage < totalPages && setCurrentPage(currentPage + 1);

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900"></div>
          <span className="ml-3 text-slate-600">Cargando COPEs...</span>
        </div>
      </div>
    );
  }

  if (filteredAndSortedCopes.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">
            {search || Object.keys(filters).length > 0 ? 'No se encontraron resultados' : 'No hay COPEs registrados'}
          </h3>
          <p className="text-slate-500">
            {search || Object.keys(filters).length > 0
              ? 'Intenta ajustar los filtros o la búsqueda'
              : 'Carga un archivo Excel o crea uno manualmente'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Header con info y selector */}
      <div className="px-6 py-4 border-b border-slate-200">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Lista de COPEs</h2>
            <p className="text-sm text-slate-500">
              Mostrando {startIndex + 1}–{endIndex} de {filteredAndSortedCopes.length} centros de trabajo
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-600">Mostrar</span>
            <div className="relative">
              <select
                value={pageSize}
                onChange={(e) => handlePageSizeChange(e.target.value as PageSize)}
                className="appearance-none bg-slate-50 border border-slate-300 text-sm rounded-lg pl-3 pr-8 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500 cursor-pointer"
              >
                {PAGE_SIZE_OPTIONS.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
                <option value="all">Todos</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Tabla */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th
                onClick={() => handleSort('ct_telmex_rosalba')}
                className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider cursor-pointer hover:bg-slate-100 transition-colors"
              >
                <div className="flex items-center gap-1">
                  COPE
                  <ArrowUpDown size={14} />
                </div>
              </th>
              <th
                onClick={() => handleSort('siglas_ct')}
                className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider cursor-pointer hover:bg-slate-100 transition-colors"
              >
                <div className="flex items-center gap-1">
                  Siglas
                  <ArrowUpDown size={14} />
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Ciudad
              </th>
              <th
                onClick={() => handleSort('area')}
                className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider cursor-pointer hover:bg-slate-100 transition-colors"
              >
                <div className="flex items-center gap-1">
                  Área
                  <ArrowUpDown size={14} />
                </div>
              </th>
              <th
                onClick={() => handleSort('nom_division')}
                className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider cursor-pointer hover:bg-slate-100 transition-colors"
              >
                <div className="flex items-center gap-1">
                  División
                  <ArrowUpDown size={14} />
                </div>
              </th>
              <th
                onClick={() => handleSort('is_active')}
                className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider cursor-pointer hover:bg-slate-100 transition-colors"
              >
                <div className="flex items-center gap-1">
                  Estado
                  <ArrowUpDown size={14} />
                </div>
              </th>
              <th className="px-6 py-3 text-right text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {currentCopes.map((cope) => (
              <tr key={cope.cope_id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div>
                    <p className="font-medium text-slate-900">{cope.ct_telmex_rosalba}</p>
                    {cope.centro_trabajo && <p className="text-xs text-slate-500">{cope.centro_trabajo}</p>}
                  </div>
                </td>
                <td className="px-6 py-4">
                  {cope.siglas_ct ? (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                      {cope.siglas_ct}
                    </span>
                  ) : (
                    <span className="text-slate-400">-</span>
                  )}
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {cope.ciudad || '-'}
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{cope.area || '-'}</td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {cope.nom_division || cope.division_pic || '-'}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      cope.is_active ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {cope.is_active ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <button onClick={() => onView(cope)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors" title="Ver detalle">
                      <Eye size={16} />
                    </button>
                    <button onClick={() => onEdit(cope)} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Editar">
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => onToggleStatus(cope)}
                      className={`p-2 rounded-lg transition-colors ${
                        cope.is_active
                          ? 'text-slate-400 hover:text-amber-600 hover:bg-amber-50'
                          : 'text-slate-400 hover:text-emerald-600 hover:bg-emerald-50'
                      }`}
                      title={cope.is_active ? 'Desactivar' : 'Activar'}
                    >
                      {cope.is_active ? <PowerOff size={16} /> : <Power size={16} />}
                    </button>
                    <button onClick={() => onDelete(cope.cope_id)} className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors" title="Eliminar">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Paginación */}
      {pageSize !== 'all' && totalPages > 1 && (
        <div className="px-6 py-4 border-t border-slate-200 flex items-center justify-between">
          <div className="text-sm text-slate-600">
            Página {currentPage} de {totalPages}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={goToPreviousPage}
              disabled={currentPage === 1}
              className="p-2 rounded-lg hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={18} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === page ? 'bg-slate-900 text-white' : 'hover:bg-slate-100 text-slate-700'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};