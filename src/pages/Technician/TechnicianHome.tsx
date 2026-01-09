import { useState, useEffect } from 'react';
import { Loader2, AlertCircle, Search, CheckCircle2 } from 'lucide-react';
import { TechnicianLayout } from '../../layouts/TechnicianLayout';
import { DistrictFilter } from './components/DistrictFilter';
import { ClientCard } from './components/ClientCard';
import { ActiveVisitCard } from './components/ActiveVisitCard';
import { useClientSearch } from './hooks/useClientSearch';
import { useActiveVisit } from './hooks/useActiveVisit';
import type { AvailableClient } from '../../features/visits/types/visit.types';

const TechnicianHome = () => {
  const [confirmClient, setConfirmClient] = useState<AvailableClient | null>(null);

  const {
    clients,
    districts,
    loading: searchLoading,
    loadingDistricts,
    error: searchError,
    filters,
    updateFilter,
    setError: setSearchError,
    searchClients,
    refreshResults,
  } = useClientSearch();

  const {
    activeVisit,
    loading: visitLoading,
    assigning,
    completing,
    error: visitError,
    successMessage,
    setError: setVisitError,
    setSuccessMessage,
    assignVisit,
    completeVisit,
  } = useActiveVisit(
    () => {},
    () => refreshResults()
  );

  /** Confirmar asignación */
  const handleConfirmAssign = async () => {
    if (!confirmClient) return;
    const success = await assignVisit(confirmClient.client_id);
    if (success) {
      setConfirmClient(null);
    }
  };

  /** Polling cada 30 segundos */
  useEffect(() => {
    if (!activeVisit && (filters.distrito || (filters.phone && filters.phone.length >= 7))) {
      const interval = setInterval(() => {
        refreshResults();
      }, 30000);
      return () => clearInterval(interval);
    }
  }, [activeVisit, filters.distrito, filters.phone, refreshResults]);

  /** Auto-ocultar mensaje de éxito */
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(''), 4000);
      return () => clearTimeout(timer);
    }
  }, [successMessage, setSuccessMessage]);

  const error = searchError || visitError;

  // Loading inicial
  if (visitLoading || loadingDistricts) {
    return (
      <TechnicianLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3">
          <Loader2 size={32} className="animate-spin text-slate-400" />
          <p className="text-slate-500">Cargando...</p>
        </div>
      </TechnicianLayout>
    );
  }

  return (
    <TechnicianLayout>
      <div className="space-y-4 max-w-lg mx-auto">
        {/* Alerta de éxito */}
        {successMessage && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-center gap-2 animate-fade-in">
            <CheckCircle2 size={18} className="text-emerald-500 flex-shrink-0" />
            <p className="text-sm text-emerald-700 font-medium">{successMessage}</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-rose-50 border border-rose-200 rounded-xl p-3 flex items-start gap-2">
            <AlertCircle size={18} className="text-rose-500 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-rose-700">{error}</p>
              <button
                onClick={() => {
                  setSearchError('');
                  setVisitError('');
                }}
                className="text-xs text-rose-600 underline mt-1"
              >
                Cerrar
              </button>
            </div>
          </div>
        )}

        {/* Si hay visita activa, SIEMPRE mostrarla */}
        {activeVisit ? (
          <ActiveVisitCard
            visit={activeVisit}
            completing={completing}
            onComplete={completeVisit}
          />
        ) : (
          <>
            {/* Filtros (ahora con búsqueda por teléfono) */}
            <DistrictFilter
              districts={districts}
              selectedDistrict={filters.distrito || ''}
              searchTerm={filters.search || ''}
              phoneTerm={filters.phone || ''}
              loading={searchLoading}
              onDistrictChange={(distrito) => {
                updateFilter('distrito', distrito);
                updateFilter('phone', '');
              }}
              onSearchChange={(search) => updateFilter('search', search)}
              onPhoneChange={(phone) => {
                updateFilter('phone', phone);
                updateFilter('distrito', '');
              }}
              onSearch={searchClients}
            />

            {/* Lista de clientes */}
            {searchLoading ? (
              <div className="flex justify-center py-8">
                <Loader2 size={24} className="animate-spin text-slate-400" />
              </div>
            ) : clients.length > 0 ? (
              <div className="space-y-3">
                <p className="text-sm text-slate-500 px-1">
                  {clients.length} cliente(s) encontrado(s)
                </p>
                {clients.map((client) => (
                  <ClientCard
                    key={client.client_id}
                    client={client}
                    onSelect={setConfirmClient}
                    disabled={assigning}
                  />
                ))}
              </div>
            ) : filters.distrito || (filters.phone && filters.phone.length >= 7) ? (
              <div className="text-center py-12">
                <Search size={40} className="mx-auto text-slate-300 mb-3" />
                <p className="text-slate-500">No hay clientes disponibles</p>
                <p className="text-sm text-slate-400 mt-1">
                  Intenta con otro distrito o búsqueda
                </p>
              </div>
            ) : (
              <div className="text-center py-12">
                <Search size={40} className="mx-auto text-slate-300 mb-3" />
                <p className="text-slate-500">Selecciona un distrito</p>
                <p className="text-sm text-slate-400 mt-1">
                  o busca por número de teléfono
                </p>
              </div>
            )}
          </>
        )}

        {/* Modal de confirmación */}
        {confirmClient && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden animate-slide-up">
              <div className="p-4 border-b border-slate-100">
                <h3 className="font-bold text-lg">Confirmar visita</h3>
              </div>
              <div className="p-4 space-y-3">
                <p className="text-slate-600">
                  ¿Deseas asignarte la visita a este cliente?
                </p>
                <div className="bg-slate-50 p-3 rounded-xl">
                  <p className="font-semibold text-slate-900">{confirmClient.nombre}</p>
                  <p className="text-sm text-slate-600 mt-1">{confirmClient.direccion}</p>
                  {confirmClient.phones && confirmClient.phones.length > 0 && (
                    <p className="text-xs text-slate-500 mt-1">
                      {confirmClient.phones.length} teléfono(s) disponible(s)
                    </p>
                  )}
                </div>
              </div>
              <div className="p-4 border-t border-slate-100 flex gap-2">
                <button
                  onClick={() => setConfirmClient(null)}
                  disabled={assigning}
                  className="flex-1 py-2.5 bg-slate-100 text-slate-700 rounded-xl font-medium disabled:opacity-50"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleConfirmAssign}
                  disabled={assigning}
                  className="flex-1 py-2.5 bg-slate-900 text-white rounded-xl font-medium disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {assigning && <Loader2 size={16} className="animate-spin" />}
                  Confirmar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </TechnicianLayout>
  );
};

export default TechnicianHome;
