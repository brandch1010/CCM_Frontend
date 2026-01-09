import { useEffect } from 'react';
import { Loader2, Users, Clock, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { SupervisorLayout } from '../../layouts/SupervisorLayout';
import { useSupervisorData } from './hooks/useSupervisorData';

const SupervisorHome = () => {
  const { dashboard, loading, error, setError, refreshAll } = useSupervisorData();

  /** Polling cada 30 segundos */
  useEffect(() => {
    const interval = setInterval(() => {
      refreshAll();
    }, 30000);
    return () => clearInterval(interval);
  }, [refreshAll]);

  if (loading) {
    return (
      <SupervisorLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3">
          <Loader2 size={32} className="animate-spin text-slate-400" />
          <p className="text-slate-500">Cargando...</p>
        </div>
      </SupervisorLayout>
    );
  }

  return (
    <SupervisorLayout>
      <div className="space-y-4 max-w-lg mx-auto py-4">
        {/* Header con refresh */}
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-slate-900">Panel de Control</h1>
          <button
            onClick={refreshAll}
            className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <RefreshCw size={18} />
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-rose-50 border border-rose-200 rounded-xl p-3 flex items-start gap-2">
            <AlertCircle size={18} className="text-rose-500 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-rose-700">{error}</p>
              <button
                onClick={() => setError('')}
                className="text-xs text-rose-600 underline mt-1"
              >
                Cerrar
              </button>
            </div>
          </div>
        )}

        {dashboard && (
          <>
            {/* Tarjeta principal - Técnicos */}
            <div className="bg-white rounded-2xl shadow-sm p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                  <Users size={24} className="text-indigo-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">{dashboard.total_technicians}</p>
                  <p className="text-sm text-slate-500">Técnicos a cargo</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-emerald-50 rounded-xl p-3 text-center">
                  <p className="text-xl font-bold text-emerald-600">{dashboard.technicians_active}</p>
                  <p className="text-xs text-slate-600">En visita</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-3 text-center">
                  <p className="text-xl font-bold text-slate-600">{dashboard.technicians_available}</p>
                  <p className="text-xs text-slate-600">Disponibles</p>
                </div>
              </div>
            </div>

            {/* Pendientes de aprobación */}
            <div className="bg-white rounded-2xl shadow-sm p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  dashboard.pending_approvals > 0 ? 'bg-amber-100' : 'bg-slate-100'
                }`}>
                  <Clock size={20} className={
                    dashboard.pending_approvals > 0 ? 'text-amber-600' : 'text-slate-400'
                  } />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-slate-900">Pendientes de Aprobación</p>
                  <p className="text-sm text-slate-500">Visitas por revisar</p>
                </div>
                <div className={`text-2xl font-bold ${
                  dashboard.pending_approvals > 0 ? 'text-amber-600' : 'text-slate-300'
                }`}>
                  {dashboard.pending_approvals}
                </div>
              </div>
              {dashboard.pending_approvals > 0 && (
                <p className="text-xs text-amber-600 bg-amber-50 rounded-lg px-3 py-2">
                  Tienes {dashboard.pending_approvals} visita(s) esperando tu aprobación
                </p>
              )}
            </div>

            {/* Resumen del día */}
            <div className="bg-white rounded-2xl shadow-sm p-5">
              <h3 className="font-semibold text-slate-900 mb-3">Resumen de Hoy</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-3 bg-slate-50 rounded-xl p-3">
                  <Clock size={18} className="text-slate-400" />
                  <div>
                    <p className="text-lg font-bold text-slate-900">{dashboard.visits_today}</p>
                    <p className="text-xs text-slate-500">Visitas realizadas</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-emerald-50 rounded-xl p-3">
                  <CheckCircle size={18} className="text-emerald-500" />
                  <div>
                    <p className="text-lg font-bold text-emerald-600">{dashboard.visits_approved_today}</p>
                    <p className="text-xs text-slate-500">Aprobadas hoy</p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </SupervisorLayout>
  );
};

export default SupervisorHome;
