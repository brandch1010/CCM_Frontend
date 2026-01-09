import { useState, useEffect } from 'react';
import { Loader2, Users, MapPin, Phone, Clock, XCircle, AlertCircle, CheckCircle2 } from 'lucide-react';
import { SupervisorLayout } from '../../layouts/SupervisorLayout';
import { useSupervisorData } from './hooks/useSupervisorData';
import { useSupervisorActions } from './hooks/useSupervisorActions';
import type { TechnicianStatus } from '../../features/supervisor/types/supervisor.types';

const SupervisorTechnicians = () => {
  const { technicians, loading, error, setError, refreshTechnicians } = useSupervisorData();
  const [cancelTarget, setCancelTarget] = useState<TechnicianStatus | null>(null);
  const [cancelReason, setCancelReason] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const { isSubmitting, cancelVisit } = useSupervisorActions(
    () => {
      setSuccessMessage('Visita cancelada exitosamente');
      setCancelTarget(null);
      setCancelReason('');
      refreshTechnicians();
    },
    (err) => setError(err)
  );

  /** Polling cada 15 segundos */
  useEffect(() => {
    const interval = setInterval(() => {
      refreshTechnicians();
    }, 15000);
    return () => clearInterval(interval);
  }, [refreshTechnicians]);

  /** Auto-ocultar mensaje de éxito */
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(''), 4000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  const handleCancelVisit = async () => {
    if (!cancelTarget?.current_visit) return;
    await cancelVisit(cancelTarget.current_visit.assignment_id, cancelReason || undefined);
  };

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleTimeString('es-MX', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: 'UTC' 
    });
  };

  if (loading) {
    return (
      <SupervisorLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3">
          <Loader2 size={32} className="animate-spin text-slate-400" />
          <p className="text-slate-500">Cargando técnicos...</p>
        </div>
      </SupervisorLayout>
    );
  }

  const activeCount = technicians.filter(t => t.current_visit).length;
  const availableCount = technicians.filter(t => !t.current_visit).length;

  return (
    <SupervisorLayout>
      <div className="space-y-4 max-w-lg mx-auto py-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-slate-900">Mis Técnicos</h1>
          <div className="flex gap-2 text-xs">
            <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-lg">
              {activeCount} activos
            </span>
            <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded-lg">
              {availableCount} disponibles
            </span>
          </div>
        </div>

        {/* Mensajes */}
        {successMessage && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-center gap-2">
            <CheckCircle2 size={18} className="text-emerald-500" />
            <p className="text-sm text-emerald-700 font-medium">{successMessage}</p>
          </div>
        )}

        {error && (
          <div className="bg-rose-50 border border-rose-200 rounded-xl p-3 flex items-start gap-2">
            <AlertCircle size={18} className="text-rose-500 flex-shrink-0" />
            <p className="text-sm text-rose-700">{error}</p>
          </div>
        )}

        {/* Lista de técnicos */}
        {technicians.length === 0 ? (
          <div className="text-center py-12">
            <Users size={40} className="mx-auto text-slate-300 mb-3" />
            <p className="text-slate-500">No tienes técnicos asignados</p>
          </div>
        ) : (
          <div className="space-y-3">
            {technicians.map((tech) => (
              <div
                key={tech.employee_id}
                className={`bg-white rounded-2xl shadow-sm p-4 border-l-4 ${
                  tech.current_visit ? 'border-emerald-500' : 'border-slate-200'
                }`}
              >
                {/* Info del técnico */}
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold text-slate-900">{tech.full_name}</p>
                    {tech.phone && (
                      <a
                        href={`tel:${tech.phone}`}
                        className="text-xs text-indigo-600 flex items-center gap-1 mt-0.5"
                      >
                        <Phone size={10} />
                        {tech.phone}
                      </a>
                    )}
                  </div>
                  <span className="text-xs text-slate-500">
                    {tech.visits_today} visitas hoy
                  </span>
                </div>

                {/* Estado actual */}
                {tech.current_visit ? (
                  <div className="bg-emerald-50 rounded-xl p-3 space-y-2">
                    <div className="flex items-center gap-2 text-emerald-700 text-sm font-medium">
                      <Clock size={14} />
                      <span>En visita desde {formatTime(tech.current_visit.assigned_at)}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin size={14} className="text-slate-400 mt-0.5 flex-shrink-0" />
                      <div className="text-sm">
                        <p className="font-medium text-slate-900">{tech.current_visit.client_name}</p>
                        <p className="text-slate-600 text-xs">{tech.current_visit.client_address}</p>
                        <p className="text-slate-500 text-xs">{tech.current_visit.distrito}</p>
                      </div>
                    </div>
                    
                    {/* Botón cancelar visita */}
                    <button
                      onClick={() => setCancelTarget(tech)}
                      className="w-full mt-2 py-2 bg-rose-100 text-rose-700 rounded-xl text-sm font-medium flex items-center justify-center gap-2 hover:bg-rose-200 transition-colors"
                    >
                      <XCircle size={14} />
                      Cancelar visita
                    </button>
                  </div>
                ) : (
                  <div className="bg-slate-50 rounded-xl p-3 text-center">
                    <p className="text-sm text-slate-500">Disponible</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Modal de confirmación para cancelar */}
        {/* Modal de confirmación para cancelar */}
        {cancelTarget && (
          <div className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center bg-black/50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden">
              <div className="p-4 border-b border-slate-100">
                <h3 className="font-bold text-lg text-rose-600">Cancelar Visita</h3>
              </div>
              <div className="p-4 space-y-3">
                <p className="text-slate-600">
                  ¿Cancelar la visita de <strong>{cancelTarget.full_name}</strong>?
                </p>
                <div className="bg-slate-50 p-3 rounded-xl text-sm">
                  <p className="font-medium text-slate-900">{cancelTarget.current_visit?.client_name}</p>
                  <p className="text-slate-500">{cancelTarget.current_visit?.client_address}</p>
                </div>
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-sm text-amber-700">
                  <strong>Nota:</strong> Esto liberará al técnico sin generar un registro de visita. 
                  El cliente volverá a estar disponible para asignar.
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Razón (opcional)
                  </label>
                  <input
                    type="text"
                    value={cancelReason}
                    onChange={(e) => setCancelReason(e.target.value)}
                    placeholder="Ej: Reasignación por zona"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm"
                  />
                </div>
              </div>
              <div className="p-4 border-t border-slate-100 flex gap-2">
                <button
                  onClick={() => {
                    setCancelTarget(null);
                    setCancelReason('');
                  }}
                  disabled={isSubmitting}
                  className="flex-1 py-2.5 bg-slate-100 text-slate-700 rounded-xl font-medium disabled:opacity-50"
                >
                  Volver
                </button>
                <button
                  onClick={handleCancelVisit}
                  disabled={isSubmitting}
                  className="flex-1 py-2.5 bg-rose-600 text-white rounded-xl font-medium disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSubmitting && <Loader2 size={16} className="animate-spin" />}
                  Cancelar Visita
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </SupervisorLayout>
  );
};

export default SupervisorTechnicians;
