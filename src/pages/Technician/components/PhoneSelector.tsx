import { Phone, X } from 'lucide-react';
import type { ClientPhone } from '../../../features/visits/types/visit.types';

interface PhoneSelectorProps {
  phones: ClientPhone[];
  isOpen: boolean;
  onClose: () => void;
  onSelect: (phone: ClientPhone) => void;
}

/**
 * Modal para seleccionar teléfono cuando hay múltiples disponibles
 * NO muestra los números, solo las etiquetas
 */
export const PhoneSelector = ({ phones, isOpen, onClose, onSelect }: PhoneSelectorProps) => {
  if (!isOpen) return null;

  const handleCall = (phone: ClientPhone) => {
    window.open(`tel:${phone.number}`, '_self');
    onSelect(phone);
    onClose();
  };

  // Filtrar solo teléfonos con número
  const validPhones = phones.filter(p => p.number);

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Phone size={18} className="text-emerald-600" />
            <h3 className="font-bold text-lg">Seleccionar teléfono</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X size={18} className="text-slate-500" />
          </button>
        </div>

        {/* Lista de teléfonos (solo etiquetas) */}
        <div className="p-2">
          {validPhones.map((phone, idx) => (
            <button
              key={idx}
              onClick={() => handleCall(phone)}
              className="w-full flex items-center justify-between p-4 hover:bg-slate-50 rounded-xl transition-colors"
            >
              <span className="font-medium text-slate-900">{phone.label}</span>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-100 text-emerald-700 rounded-lg">
                <Phone size={14} />
                <span className="text-sm font-medium">Llamar</span>
              </div>
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100">
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-slate-100 text-slate-700 rounded-xl font-medium text-sm"
          >
            Cancelar
          </button>
        </div>
      </div>

      <style>{`
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};