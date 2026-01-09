import { useState } from 'react';
import { MapPin, Phone, Navigation, Clock, CheckCircle, Loader2, Camera, Image, ChevronDown, ChevronUp } from 'lucide-react';
import type { ActiveVisit, VisitStatus, PhotoEvidence, ClientPhone } from '../../../features/visits/types/visit.types';
import { VISIT_STATUS_OPTIONS } from '../../../features/visits/types/visit.types';
import { CameraCapture } from './CameraCapture';
import { PhoneSelector } from './PhoneSelector';

interface ActiveVisitCardProps {
  visit: ActiveVisit;
  completing: boolean;
  onComplete: (status: VisitStatus, notes?: string, arrivalEvidence?: PhotoEvidence, preinstallEvidence?: PhotoEvidence) => Promise<boolean>;
}

export const ActiveVisitCard = ({ visit, completing, onComplete }: ActiveVisitCardProps) => {
  const [selectedStatus, setSelectedStatus] = useState<VisitStatus | ''>('');
  const [notes, setNotes] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [showPhoneSelector, setShowPhoneSelector] = useState(false);
  const [showAllPhones, setShowAllPhones] = useState(false);
  
  // Estados de evidencia
  const [showArrivalCamera, setShowArrivalCamera] = useState(false);
  const [showPreinstallCamera, setShowPreinstallCamera] = useState(false);
  const [arrivalEvidence, setArrivalEvidence] = useState<PhotoEvidence | null>(null);
  const [preinstallEvidence, setPreinstallEvidence] = useState<PhotoEvidence | null>(null);

  const { client } = visit;
  const hasMultiplePhones = client.phones && client.phones.length > 1;
  const primaryPhone = client.phones?.find(p => p.type === 'PRINCIPAL') || client.phones?.[0];

  const handleOpenMaps = () => {
    const address = encodeURIComponent(`${client.direccion}, ${client.ciudad || ''}`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, '_blank');
  };

  const handleCall = (phone?: ClientPhone) => {
    if (phone) {
      window.open(`tel:${phone.number}`, '_self');
    } else if (hasMultiplePhones) {
      setShowPhoneSelector(true);
    } else if (primaryPhone) {
      window.open(`tel:${primaryPhone.number}`, '_self');
    }
  };

  const handleComplete = async () => {
    if (!selectedStatus) return;
    if (!arrivalEvidence) {
      alert('Debes tomar la foto de llegada');
      return;
    }

    const success = await onComplete(
      selectedStatus,
      notes || undefined,
      arrivalEvidence,
      preinstallEvidence || undefined
    );
    
    if (success) {
      setSelectedStatus('');
      setNotes('');
      setShowForm(false);
      setArrivalEvidence(null);
      setPreinstallEvidence(null);
    }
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

  return (
    <>
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {/* Header */}
        <div className="bg-emerald-600 text-white px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock size={16} />
              <span className="text-sm font-medium">Visita en proceso</span>
            </div>
            <span className="text-xs opacity-80">Desde {formatTime(visit.assigned_at)}</span>
          </div>
        </div>

        {/* Info del cliente */}
        <div className="p-4 space-y-3">
          <h3 className="font-bold text-lg text-slate-900">{client.nombre}</h3>

          {/* Dirección destacada */}
          <div className="flex items-start gap-2 bg-slate-50 p-3 rounded-xl">
            <MapPin size={18} className="text-rose-500 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-medium text-slate-900">{client.direccion}</p>
              {client.colonia && <p className="text-sm text-slate-500">Col. {client.colonia}</p>}
              {client.ciudad && <p className="text-sm text-slate-500">{client.ciudad}</p>}
            </div>
          </div>

          {/* Acciones rápidas */}
          <div className="flex gap-2">
            <button
              onClick={handleOpenMaps}
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-blue-50 text-blue-700 rounded-xl font-medium text-sm active:bg-blue-100"
            >
              <Navigation size={16} />
              Abrir mapa
            </button>
            {client.phones && client.phones.length > 0 && (
              <button
                onClick={() => handleCall()}
                className="flex-1 flex items-center justify-center gap-2 py-3 bg-emerald-50 text-emerald-700 rounded-xl font-medium text-sm active:bg-emerald-100"
              >
                <Phone size={16} />
                {hasMultiplePhones ? 'Llamar...' : 'Llamar'}
              </button>
            )}
          </div>

          {/* Lista de teléfonos expandible (solo etiquetas) */}
          {client.phones && client.phones.length > 0 && (
            <div className="bg-slate-50 rounded-xl p-3">
              <button
                onClick={() => setShowAllPhones(!showAllPhones)}
                className="flex items-center justify-between w-full text-sm"
              >
                <span className="font-medium text-slate-700">
                  Teléfonos ({client.phones.filter(p => p.number).length})
                </span>
                {showAllPhones ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              
              {showAllPhones && (
                <div className="mt-2 space-y-1.5">
                  {client.phones.filter(p => p.number).map((phone, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleCall(phone)}
                      className="flex items-center justify-between w-full px-3 py-2.5 bg-white hover:bg-emerald-50 rounded-lg transition-colors"
                    >
                      <span className="font-medium text-slate-700">{phone.label}</span>
                      <div className="flex items-center gap-1 text-emerald-600">
                        <Phone size={14} />
                        <span className="text-xs font-medium">Llamar</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Info adicional */}
          <div className="text-xs text-slate-500 space-y-1">
            {client.cuenta && <p>CUC: {client.cuenta}</p>}
            {client.cope && <p>COPE: {client.cope}</p>}
            <p>Distrito: {client.distrito}</p>
          </div>
        </div>

        {/* Formulario de completar */}
        <div className="border-t border-slate-100 p-4">
          {!showForm ? (
            <button
              onClick={() => setShowForm(true)}
              className="w-full py-3 bg-slate-900 text-white rounded-xl font-medium flex items-center justify-center gap-2 active:bg-slate-800"
            >
              <CheckCircle size={18} />
              Finalizar visita
            </button>
          ) : (
            <div className="space-y-4">
              {/* Foto de llegada (obligatoria) */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  📷 Foto de llegada *
                </label>
                {arrivalEvidence ? (
                  <div className="relative">
                    <img
                      src={arrivalEvidence.photoBase64}
                      alt="Llegada"
                      className="w-full h-32 object-cover rounded-xl"
                    />
                    <button
                      onClick={() => setShowArrivalCamera(true)}
                      className="absolute bottom-2 right-2 px-2 py-1 bg-black/60 text-white text-xs rounded-lg flex items-center gap-1"
                    >
                      <Camera size={12} />
                      Cambiar
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setShowArrivalCamera(true)}
                    className="w-full py-8 border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center gap-2 text-slate-500 hover:border-slate-400 hover:bg-slate-50 transition-colors"
                  >
                    <Camera size={24} />
                    <span className="text-sm font-medium">Tomar foto de llegada</span>
                  </button>
                )}
              </div>

              {/* Foto de preinstalación (opcional) */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  📷 Foto de preinstalación (opcional)
                </label>
                {preinstallEvidence ? (
                  <div className="relative">
                    <img
                      src={preinstallEvidence.photoBase64}
                      alt="Preinstalación"
                      className="w-full h-32 object-cover rounded-xl"
                    />
                    <button
                      onClick={() => setShowPreinstallCamera(true)}
                      className="absolute bottom-2 right-2 px-2 py-1 bg-black/60 text-white text-xs rounded-lg flex items-center gap-1"
                    >
                      <Camera size={12} />
                      Cambiar
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setShowPreinstallCamera(true)}
                    className="w-full py-4 border border-slate-200 rounded-xl flex items-center justify-center gap-2 text-slate-500 hover:border-slate-300 hover:bg-slate-50 transition-colors"
                  >
                    <Image size={18} />
                    <span className="text-sm">Agregar foto</span>
                  </button>
                )}
              </div>

              {/* Estatus */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Estatus de la visita *
                </label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value as VisitStatus)}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-slate-900"
                  disabled={completing}
                >
                  <option value="">Selecciona un estatus</option>
                  {VISIT_STATUS_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Notas */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Notas (opcional)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Observaciones de la visita..."
                  rows={3}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-slate-900 resize-none"
                  disabled={completing}
                />
              </div>

              {/* Botones */}
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setShowForm(false);
                    setArrivalEvidence(null);
                    setPreinstallEvidence(null);
                  }}
                  disabled={completing}
                  className="flex-1 py-2.5 bg-slate-100 text-slate-700 rounded-xl font-medium text-sm disabled:opacity-50"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleComplete}
                  disabled={!selectedStatus || !arrivalEvidence || completing}
                  className="flex-1 py-2.5 bg-emerald-600 text-white rounded-xl font-medium text-sm disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {completing ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <CheckCircle size={16} />
                  )}
                  Completar
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modal selector de teléfonos */}
      {client.phones && (
        <PhoneSelector
          phones={client.phones}
          isOpen={showPhoneSelector}
          onClose={() => setShowPhoneSelector(false)}
          onSelect={() => {}}
        />
      )}

      {/* Cámara para foto de llegada */}
      {showArrivalCamera && (
        <CameraCapture
          title="Foto de llegada"
          required
          onCapture={(evidence) => {
            setArrivalEvidence(evidence);
            setShowArrivalCamera(false);
          }}
          onCancel={() => setShowArrivalCamera(false)}
        />
      )}

      {/* Cámara para foto de preinstalación */}
      {showPreinstallCamera && (
        <CameraCapture
          title="Foto de preinstalación"
          onCapture={(evidence) => {
            setPreinstallEvidence(evidence);
            setShowPreinstallCamera(false);
          }}
          onCancel={() => setShowPreinstallCamera(false)}
        />
      )}
    </>
  );
};