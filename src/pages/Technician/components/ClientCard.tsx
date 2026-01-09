import { MapPin, User, Clock, Phone } from 'lucide-react';
import type { AvailableClient } from '../../../features/visits/types/visit.types';

interface ClientCardProps {
  client: AvailableClient;
  onSelect: (client: AvailableClient) => void;
  disabled?: boolean;
}

export const ClientCard = ({ client, onSelect, disabled }: ClientCardProps) => {
  const isAssigned = client.is_assigned;
  const phoneCount = client.phones?.filter(p => p.number)?.length || 0;

  return (
    <div
      className={`bg-white rounded-2xl shadow-sm p-4 border-2 transition-all ${
        isAssigned
          ? 'border-amber-200 bg-amber-50 opacity-75'
          : disabled
          ? 'border-slate-100 opacity-50'
          : 'border-transparent hover:border-slate-900 cursor-pointer active:scale-[0.98]'
      }`}
      onClick={() => !isAssigned && !disabled && onSelect(client)}
    >
      {/* Estado asignado */}
      {isAssigned && (
        <div className="flex items-center gap-1.5 text-amber-700 text-xs font-medium mb-2">
          <Clock size={12} />
          <span>En proceso - {client.assigned_to}</span>
        </div>
      )}

      {/* Nombre */}
      <div className="flex items-start gap-2 mb-2">
        <User size={16} className="text-slate-400 mt-0.5 flex-shrink-0" />
        <p className="font-semibold text-slate-900 text-sm leading-tight">
          {client.nombre}
        </p>
      </div>

      {/* Dirección */}
      <div className="flex items-start gap-2 mb-2">
        <MapPin size={16} className="text-rose-500 mt-0.5 flex-shrink-0" />
        <p className="text-slate-700 text-sm font-medium leading-tight">
          {client.direccion}
        </p>
      </div>

      {/* Info adicional */}
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
        {client.colonia && <span>Col. {client.colonia}</span>}
        {client.ciudad && <span>{client.ciudad}</span>}
      </div>

      {/* Indicador de teléfonos disponibles (sin mostrar números) */}
      {phoneCount > 0 && (
        <div className="mt-2 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Phone size={12} className="text-emerald-500" />
            <span>{phoneCount} teléfono{phoneCount > 1 ? 's' : ''} disponible{phoneCount > 1 ? 's' : ''}</span>
          </div>
        </div>
      )}

      {/* Cuenta */}
      {client.cuenta && (
        <div className="mt-2 pt-2 border-t border-slate-100">
          <span className="text-xs text-slate-400">CUC: {client.cuenta}</span>
        </div>
      )}
    </div>
  );
};