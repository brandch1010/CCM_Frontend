import { useState, useEffect } from 'react';
import { Loader2, ClipboardCheck, CheckCircle, XCircle, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { SupervisorLayout } from '../../layouts/SupervisorLayout';
import { useSupervisorData } from './hooks/useSupervisorData';
import { useSupervisorActions } from './hooks/useSupervisorActions';
import { VISIT_STATUS_LABELS } from '../../features/supervisor/types/supervisor.types';
import type { VisitForApproval } from '../../features/supervisor/types/supervisor.types';

const SupervisorApprovals = () => {
  const { pendingApprovals, loading, error, setError, refreshPending } = useSupervisorData();
  const [selectedVisit, setSelectedVisit] = useState<VisitForApproval | null>(null);
  const [action, setAction] = useState<'approve' | 'reject' | null>(null);
  const [notes, setNotes] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const { isSubmitting, approveVisit, rejectVisit } = useSupervisorActions(
    () => {
      setSuccessMessage(action === 'approve' ? 'Visita aprobada' : 'Visita rechazada');
      setSelectedVisit(null);
      setAction(null);
      setNotes('');
      refreshPending();
    },
    (err) => setError(err)
  );

  /** Polling cada 30 segundos */
  useEffect(() => {
    const interval = setInterval(() => {
      refreshPending();
    }, 30000);
    return () => clearInterval(interval);
  }, [refreshPending]);

  /** Auto-ocultar mensaje de éxito */
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(''), 4000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  const handleAction = async () => {
    if (!selectedVisit || !action) return;
    
    if (action === 'approve') {
      await approveVisit(selectedVisit.assignment_id, notes || undefined);
    } else {
      await rejectVisit(selectedVisit.assignment_id, notes || undefined);
    }
  };

  const formatDateTime = (dateStr: string) => {
    const date = new Date(dateStr);

    return {
      date: date.toLocaleDateString('es-MX', {
        day: '2-digit',
        month: 'short',
      }),
      time: date.toLocaleTimeString('es-MX', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
        timeZone: 'UTC',
      }),
    };
  };


  if (loading) {
    return (
      <SupervisorLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3">
          <Loader2 size={32} className="animate-spin text-slate-400" />
          <p className="text-slate-500">Cargando pendientes...</p>
        </div>
      </SupervisorLayout>
    );
  }

  return (
    <SupervisorLayout>
      <div className="space-y-4 max-w-lg mx-auto py-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-slate-900">Aprobar Visitas</h1>
          {pendingApprovals.length > 0 && (
            <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-lg text-sm font-medium">
              {pendingApprovals.length} pendiente{pendingApprovals.length > 1 ? 's' : ''}
            </span>
          )}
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

        {/* Lista de pendientes */}
        {pendingApprovals.length === 0 ? (
          <div className="text-center py-12">
            <ClipboardCheck size={40} className="mx-auto text-slate-300 mb-3" />
            <p className="text-slate-500">Sin visitas pendientes</p>
            <p className="text-sm text-slate-400 mt-1">Todas las visitas han sido revisadas</p>
          </div>
        ) : (
          <div className="space-y-3">
            {pendingApprovals.map((visit) => {
              const completed = formatDateTime(visit.completed_at);
              
              return (
                <div
                  key={visit.assignment_id}
                  className="bg-white rounded-2xl shadow-sm p-4 space-y-3"
                >
                  {/* Técnico y fecha */}
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-slate-900">{visit.technician_name}</p>
                      <p className="text-xs text-slate-500">{visit.distrito}</p>
                    </div>
                    <div className="text-right text-xs text-slate-500">
                      <p>{completed.date}</p>
                      <p>{completed.time}</p>
                    </div>
                  </div>

                  {/* Cliente */}
                  <div className="bg-slate-50 rounded-xl p-3">
                    <p className="font-medium text-slate-900 text-sm">{visit.client_name}</p>
                    <p className="text-xs text-slate-500">{visit.client_address}</p>
                  </div>

                  {/* Estatus reportado */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Estatus:</span>
                    <span className="text-sm font-medium text-slate-900 bg-slate-100 px-2 py-1 rounded-lg">
                      {VISIT_STATUS_LABELS[visit.status] || visit.status}
                    </span>
                  </div>

                  {/* Notas del técnico */}
                  {visit.technician_notes && (
                    <div className="text-sm">
                      <p className="text-slate-500 mb-1">Notas del técnico:</p>
                      <p className="text-slate-700 italic bg-amber-50 rounded-lg px-3 py-2">
                        "{visit.technician_notes}"
                      </p>
                    </div>
                  )}

                  {/* Botones de acción */}
                  <div className="flex gap-2 pt-2">
                    <button
                      onClick={() => {
                        setSelectedVisit(visit);
                        setAction('reject');
                      }}
                      className="flex-1 py-2.5 bg-rose-100 text-rose-700 rounded-xl font-medium text-sm flex items-center justify-center gap-2 hover:bg-rose-200 transition-colors"
                    >
                      <XCircle size={16} />
                      Rechazar
                    </button>
                    <button
                      onClick={() => {
                        setSelectedVisit(visit);
                        setAction('approve');
                      }}
                      className="flex-1 py-2.5 bg-emerald-600 text-white rounded-xl font-medium text-sm flex items-center justify-center gap-2 hover:bg-emerald-700 transition-colors"
                    >
                      <CheckCircle size={16} />
                      Aprobar
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Modal de confirmación */}
        {/* Modal de confirmación */}
        {selectedVisit && action && (
          <div className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center bg-black/50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden">
              <div className={`p-4 border-b ${
                action === 'approve' ? 'border-emerald-100 bg-emerald-50' : 'border-rose-100 bg-rose-50'
              }`}>
                <h3 className={`font-bold text-lg ${
                  action === 'approve' ? 'text-emerald-700' : 'text-rose-700'
                }`}>
                  {action === 'approve' ? 'Aprobar Visita' : 'Rechazar Visita'}
                </h3>
              </div>
              <div className="p-4 space-y-3">
                <div className="bg-slate-50 p-3 rounded-xl">
                  <p className="font-medium text-slate-900">{selectedVisit.technician_name}</p>
                  <p className="text-sm text-slate-600">{selectedVisit.client_name}</p>
                  <p className="text-xs text-slate-500 mt-1">
                    {VISIT_STATUS_LABELS[selectedVisit.status] || selectedVisit.status}
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Notas {action === 'reject' ? '(recomendado)' : '(opcional)'}
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={action === 'reject' 
                      ? 'Explica por qué se rechaza...' 
                      : 'Agregar comentario...'}
                    rows={3}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm resize-none"
                  />
                </div>
              </div>
              <div className="p-4 border-t border-slate-100 flex gap-2">
                <button
                  onClick={() => {
                    setSelectedVisit(null);
                    setAction(null);
                    setNotes('');
                  }}
                  disabled={isSubmitting}
                  className="flex-1 py-2.5 bg-slate-100 text-slate-700 rounded-xl font-medium disabled:opacity-50"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleAction}
                  disabled={isSubmitting}
                  className={`flex-1 py-2.5 text-white rounded-xl font-medium disabled:opacity-50 flex items-center justify-center gap-2 ${
                    action === 'approve' ? 'bg-emerald-600' : 'bg-rose-600'
                  }`}
                >
                  {isSubmitting && <Loader2 size={16} className="animate-spin" />}
                  {action === 'approve' ? 'Confirmar Aprobación' : 'Confirmar Rechazo'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </SupervisorLayout>
  );
};

export default SupervisorApprovals;
