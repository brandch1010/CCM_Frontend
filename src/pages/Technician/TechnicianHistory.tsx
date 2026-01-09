import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  Loader2,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Calendar,
  List,
} from 'lucide-react';
import { TechnicianLayout } from '../../layouts/TechnicianLayout';
import { visitApi } from '../../features/visits/api/visitApi';
import type { VisitHistory, SupervisorApproval } from '../../features/visits/types/visit.types';
import { VISIT_STATUS_OPTIONS } from '../../features/visits/types/visit.types';

const ITEMS_PER_PAGE = 10;

/* =======================
   Helpers
======================= */

const formatTime = (dateStr: string) =>
  new Date(dateStr).toLocaleTimeString('es-MX', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

const formatDate = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString('es-MX', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

const getApprovalBadge = (approval: SupervisorApproval) => {
  switch (approval) {
    case 'APROBADO':
      return (
        <span className="inline-flex items-center gap-1 text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
          <CheckCircle size={10} /> Aprobado
        </span>
      );
    case 'RECHAZADO':
      return (
        <span className="inline-flex items-center gap-1 text-xs text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full">
          <XCircle size={10} /> Rechazado
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1 text-xs text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
          <Clock size={10} /> Pendiente
        </span>
      );
  }
};

/* =======================
   Component
======================= */

const TechnicianHistory = () => {
  const [history, setHistory] = useState<VisitHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [viewAll, setViewAll] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  
  // Ref para el input de fecha
  const dateInputRef = useRef<HTMLInputElement>(null);

  /* =======================
     Data fetch
  ======================= */

  useEffect(() => {
    const loadHistory = async () => {
      setLoading(true);
      try {
        const response = await visitApi.getMyHistory(selectedDate || undefined);
        setHistory(response.success && response.data ? response.data : []);
      } catch (error) {
        console.error('Error cargando historial:', error);
        setHistory([]);
      } finally {
        setLoading(false);
      }
    };

    loadHistory();
  }, [selectedDate]);

  /* Reset de página cuando cambian filtros */
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedDate, viewAll]);

  /* =======================
     Derived state
  ======================= */

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(history.length / ITEMS_PER_PAGE)),
    [history.length]
  );

  const paginatedHistory = useMemo(() => {
    if (viewAll) return history;
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return history.slice(start, start + ITEMS_PER_PAGE);
  }, [history, viewAll, currentPage]);

  const hasFilters = Boolean(selectedDate || viewAll);

  const getStatusLabel = useCallback(
    (status: string) =>
      VISIT_STATUS_OPTIONS.find((o) => o.value === status)?.label || status,
    []
  );

  /* =======================
     Handlers
  ======================= */

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewAll = () => {
    setViewAll((prev) => !prev);
    setSelectedDate(null);
  };

  const handleDateButtonClick = () => {
    // Abrir el selector de fecha programáticamente
    if (dateInputRef.current) {
      dateInputRef.current.showPicker();
    }
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const date = e.target.value;
    setSelectedDate(date || null);
    setViewAll(false);
  };

  const handleResetFilters = () => {
    setSelectedDate(null);
    setViewAll(false);
    setCurrentPage(1);
  };

  /* =======================
     Render
  ======================= */

  return (
    <TechnicianLayout>
      <div className="space-y-4 max-w-lg mx-auto">
        {/* =======================
            Filtros
        ======================= */}
        <div className="bg-white rounded-2xl shadow-sm p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-slate-900">Filtros</h2>
            {hasFilters && (
              <button
                onClick={handleResetFilters}
                className="text-xs text-indigo-600 hover:text-indigo-800"
              >
                Limpiar filtros
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2">
            {/* Botón Ver Todas */}
            <button
              onClick={handleViewAll}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border transition ${
                viewAll
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <List size={16} />
              <span className="text-sm font-medium">
                {viewAll ? 'Todas' : 'Ver todas'}
              </span>
            </button>

            {/* Botón Por Fecha - Solución mejorada */}
            <div className="relative">
              <button
                type="button"
                onClick={handleDateButtonClick}
                className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border transition ${
                  selectedDate
                    ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Calendar size={16} />
                <span className="text-sm font-medium">
                  {selectedDate ? formatDate(selectedDate) : 'Por fecha'}
                </span>
              </button>
              
              {/* Input oculto pero funcional */}
              <input
                ref={dateInputRef}
                type="date"
                value={selectedDate || ''}
                onChange={handleDateChange}
                className="sr-only"
                aria-label="Seleccionar fecha"
              />
            </div>
          </div>
        </div>

        {/* =======================
            Lista
        ======================= */}
        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 size={24} className="animate-spin text-slate-400" />
          </div>
        ) : paginatedHistory.length > 0 ? (
          <>
            <div className="space-y-3">
              {paginatedHistory.map((item) => (
                <div
                  key={item.assignment_id}
                  className="bg-white rounded-2xl shadow-sm p-4 space-y-2"
                >
                  <div className="flex justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-900 truncate">
                        {item.client_name}
                      </p>
                      <p className="text-sm text-slate-500 truncate">
                        {item.client_address}
                      </p>
                    </div>
                    {getApprovalBadge(item.supervisor_approval)}
                  </div>

                  <div className="flex justify-between pt-2 border-t border-slate-100">
                    <span className="text-sm font-medium text-slate-700">
                      {getStatusLabel(item.status)}
                    </span>
                    <span className="text-xs text-slate-400">
                      {formatTime(item.assigned_at)}
                      {item.completed_at && ` - ${formatTime(item.completed_at)}`}
                    </span>
                  </div>

                  {item.technician_notes && (
                    <p className="text-xs text-slate-500 italic">
                      "{item.technician_notes}"
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Paginación */}
            {!viewAll && totalPages > 1 && (
              <div className="flex justify-between items-center bg-white rounded-2xl shadow-sm p-4">
                <button
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                  className="flex items-center gap-1 px-3 py-2 text-sm bg-slate-50 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-100 transition"
                >
                  <ChevronLeft size={16} /> Anterior
                </button>

                <span className="text-sm text-slate-500">
                  {currentPage} / {totalPages}
                </span>

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => handlePageChange(currentPage + 1)}
                  className="flex items-center gap-1 px-3 py-2 text-sm bg-slate-50 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-100 transition"
                >
                  Siguiente <ChevronRight size={16} />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <AlertCircle size={40} className="mx-auto text-slate-300 mb-3" />
            <p className="text-slate-500">
              {hasFilters
                ? 'No hay visitas con los filtros aplicados'
                : 'Sin visitas registradas'}
            </p>
          </div>
        )}
      </div>
    </TechnicianLayout>
  );
};

export default TechnicianHistory;