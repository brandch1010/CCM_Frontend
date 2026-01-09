import { useState, useEffect } from 'react';
import { Button } from '../../../../components/ui';
import type { Cope, CreateCopeDTO, CopeCatalogs } from '../../../../features/copes/types/cope.types';

interface Props {
  initial?: Cope | null;
  catalogs: CopeCatalogs | null;
  onSubmit: (data: CreateCopeDTO) => Promise<void>;
  onCancel: () => void;
  isSubmitting: boolean;
}

type TabKey = 'basico' | 'ubicacion' | 'organizacion' | 'operacion' | 'metricas';

export const CopeFormSection = ({ initial, catalogs, onSubmit, onCancel, isSubmitting }: Props) => {
  const [activeTab, setActiveTab] = useState<TabKey>('basico');
  const [formData, setFormData] = useState<CreateCopeDTO>({
    ct_telmex_rosalba: '',
    centro_trabajo: '',
    nombre_ct: '',
    area: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initial) {
      setFormData({
        ct_telmex_rosalba: initial.ct_telmex_rosalba,
        centro_trabajo: initial.centro_trabajo,
        nombre_ct: initial.nombre_ct,
        area: initial.area,
        llave_area_ct: initial.llave_area_ct || undefined,
        direccion: initial.direccion || undefined,
        subdireccion: initial.subdireccion || undefined,
        div_red_nacional: initial.div_red_nacional || undefined,
        ciudad: initial.ciudad || undefined,
        estado: initial.estado || undefined,
        siglas_ct: initial.siglas_ct || undefined,
        siglas_pis: initial.siglas_pis || undefined,
        lib: initial.lib || undefined,
        ct_pis: initial.ct_pis || undefined,
        division_pic: initial.division_pic || undefined,
        area_pic: initial.area_pic || undefined,
        llave_pic: initial.llave_pic || undefined,
        implementacion: initial.implementacion || undefined,
        asignacion: initial.asignacion || undefined,
        direccion_red_nacional: initial.direccion_red_nacional || undefined,
        nom_division: initial.nom_division || undefined,
        nom_area: initial.nom_area || undefined,
        ciudad_tmx: initial.ciudad_tmx || undefined,
        almacen: initial.almacen || undefined,
        almacen_cambios: initial.almacen_cambios || undefined,
        crecimiento: initial.crecimiento || undefined,
        area_rosalba: initial.area_rosalba || undefined,
        ciudad_rosalba: initial.ciudad_rosalba || undefined,
        ciudad_45_rosalba: initial.ciudad_45_rosalba || undefined,
        orden_45: initial.orden_45 || undefined,
        trabaja_personal_propio: initial.trabaja_personal_propio || undefined,
        observaciones: initial.observaciones || undefined,
        implementacion_2: initial.implementacion_2 || undefined,
        ponderado_carso: initial.ponderado_carso || undefined,
        ponderado_pc: initial.ponderado_pc || undefined,
        ont_modem: initial.ont_modem,
        enrutamiento_vigente: initial.enrutamiento_vigente || undefined,
      });
    }
  }, [initial]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.ct_telmex_rosalba?.trim()) newErrors.ct_telmex_rosalba = 'Requerido';
    if (!formData.centro_trabajo?.trim()) newErrors.centro_trabajo = 'Requerido';
    if (!formData.nombre_ct?.trim()) newErrors.nombre_ct = 'Requerido';
    if (!formData.area?.trim()) newErrors.area = 'Requerido';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    await onSubmit(formData);
  };

  const handleChange = (field: keyof CreateCopeDTO, value: string | number | boolean | undefined) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'basico', label: 'Datos Básicos' },
    { key: 'ubicacion', label: 'Ubicación' },
    { key: 'organizacion', label: 'Organización' },
    { key: 'operacion', label: 'Operación' },
    { key: 'metricas', label: 'Métricas' },
  ];

  const inputClass = "w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 focus:border-transparent text-sm";
  const labelClass = "block text-sm font-medium text-slate-700 mb-1";
  const errorClass = "text-xs text-rose-500 mt-1";

  return (
    <form onSubmit={handleSubmit}>
      {/* Tabs */}
      <div className="flex gap-1 mb-6 border-b border-slate-200">
        {tabs.map(tab => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 text-sm font-medium -mb-px ${
              activeTab === tab.key
                ? 'text-slate-900 border-b-2 border-slate-900'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
        {/* Tab: Datos Básicos */}
        {activeTab === 'basico' && (
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className={labelClass}>CT TELMEX (ROSALBA) *</label>
              <input className={inputClass} value={formData.ct_telmex_rosalba} onChange={e => handleChange('ct_telmex_rosalba', e.target.value)} />
              {errors.ct_telmex_rosalba && <p className={errorClass}>{errors.ct_telmex_rosalba}</p>}
            </div>
            <div>
              <label className={labelClass}>Centro de Trabajo *</label>
              <input className={inputClass} value={formData.centro_trabajo} onChange={e => handleChange('centro_trabajo', e.target.value)} />
              {errors.centro_trabajo && <p className={errorClass}>{errors.centro_trabajo}</p>}
            </div>
            <div>
              <label className={labelClass}>Nombre CT *</label>
              <input className={inputClass} value={formData.nombre_ct} onChange={e => handleChange('nombre_ct', e.target.value)} />
              {errors.nombre_ct && <p className={errorClass}>{errors.nombre_ct}</p>}
            </div>
            <div>
              <label className={labelClass}>Siglas CT</label>
              <input className={inputClass} value={formData.siglas_ct || ''} onChange={e => handleChange('siglas_ct', e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Siglas PIS</label>
              <input className={inputClass} value={formData.siglas_pis || ''} onChange={e => handleChange('siglas_pis', e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>LIB</label>
              <input className={inputClass} value={formData.lib || ''} onChange={e => handleChange('lib', e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>CT PIS</label>
              <input className={inputClass} value={formData.ct_pis || ''} onChange={e => handleChange('ct_pis', e.target.value)} />
            </div>
          </div>
        )}

        {/* Tab: Ubicación */}
        {activeTab === 'ubicacion' && (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Ciudad</label>
              <input className={inputClass} value={formData.ciudad || ''} onChange={e => handleChange('ciudad', e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Estado</label>
              <input className={inputClass} value={formData.estado || ''} onChange={e => handleChange('estado', e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Ciudad TMX</label>
              <input className={inputClass} value={formData.ciudad_tmx || ''} onChange={e => handleChange('ciudad_tmx', e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Ciudad 45 (ROSALBA)</label>
              <input className={inputClass} value={formData.ciudad_45_rosalba || ''} onChange={e => handleChange('ciudad_45_rosalba', e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Orden 45</label>
              <input type="number" className={inputClass} value={formData.orden_45 || ''} onChange={e => handleChange('orden_45', e.target.value ? Number(e.target.value) : undefined)} />
            </div>
            <div>
              <label className={labelClass}>Almacén</label>
              <select className={inputClass} value={formData.almacen || ''} onChange={e => handleChange('almacen', e.target.value)}>
                <option value="">Seleccionar...</option>
                {catalogs?.almacenes.map(a => <option key={a} value={a}>{a}</option>)}
              </select>
            </div>
          </div>
        )}

        {/* Tab: Organización */}
        {activeTab === 'organizacion' && (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Área *</label>
              <select className={inputClass} value={formData.area} onChange={e => handleChange('area', e.target.value)}>
                <option value="">Seleccionar...</option>
                {catalogs?.areas.map(a => <option key={a} value={a}>{a}</option>)}
              </select>
              {errors.area && <p className={errorClass}>{errors.area}</p>}
            </div>
            <div>
              <label className={labelClass}>Dirección</label>
              <select className={inputClass} value={formData.direccion || ''} onChange={e => handleChange('direccion', e.target.value)}>
                <option value="">Seleccionar...</option>
                {catalogs?.direcciones.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className={labelClass}>Subdirección</label>
              <select className={inputClass} value={formData.subdireccion || ''} onChange={e => handleChange('subdireccion', e.target.value)}>
                <option value="">Seleccionar...</option>
                {catalogs?.subdirecciones.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className={labelClass}>División</label>
              <select className={inputClass} value={formData.nom_division || ''} onChange={e => handleChange('nom_division', e.target.value)}>
                <option value="">Seleccionar...</option>
                {catalogs?.divisiones.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className={labelClass}>División PIC</label>
              <select className={inputClass} value={formData.division_pic || ''} onChange={e => handleChange('division_pic', e.target.value)}>
                <option value="">Seleccionar...</option>
                {catalogs?.division_pic.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className={labelClass}>Área PIC</label>
              <input className={inputClass} value={formData.area_pic || ''} onChange={e => handleChange('area_pic', e.target.value)} />
            </div>
          </div>
        )}

        {/* Tab: Operación */}
        {activeTab === 'operacion' && (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Implementación</label>
              <select className={inputClass} value={formData.implementacion || ''} onChange={e => handleChange('implementacion', e.target.value)}>
                <option value="">Seleccionar...</option>
                {catalogs?.implementaciones.map(i => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>
            <div>
              <label className={labelClass}>Implementación 2</label>
              <select className={inputClass} value={formData.implementacion_2 || ''} onChange={e => handleChange('implementacion_2', e.target.value)}>
                <option value="">Seleccionar...</option>
                {catalogs?.implementaciones_2.map(i => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>
            <div className="col-span-2">
              <label className={labelClass}>Trabaja con Personal Propio</label>
              <input className={inputClass} value={formData.trabaja_personal_propio || ''} onChange={e => handleChange('trabaja_personal_propio', e.target.value)} placeholder="Ej: Solo PCI Y HELICOM" />
            </div>
            <div className="col-span-2">
              <label className={labelClass}>Observaciones</label>
              <input className={inputClass} value={formData.observaciones || ''} onChange={e => handleChange('observaciones', e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Enrutamiento Vigente</label>
              <input className={inputClass} value={formData.enrutamiento_vigente || ''} onChange={e => handleChange('enrutamiento_vigente', e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Crecimiento</label>
              <input type="number" className={inputClass} value={formData.crecimiento || ''} onChange={e => handleChange('crecimiento', e.target.value ? Number(e.target.value) : undefined)} />
            </div>
          </div>
        )}

        {/* Tab: Métricas */}
        {activeTab === 'metricas' && (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Asignación</label>
              <input type="number" step="0.01" className={inputClass} value={formData.asignacion || ''} onChange={e => handleChange('asignacion', e.target.value ? Number(e.target.value) : undefined)} />
            </div>
            <div>
              <label className={labelClass}>Ponderado CARSO</label>
              <input type="number" step="0.01" min="0" max="1" className={inputClass} value={formData.ponderado_carso || ''} onChange={e => handleChange('ponderado_carso', e.target.value ? Number(e.target.value) : undefined)} />
            </div>
            <div>
              <label className={labelClass}>Ponderado PC</label>
              <input type="number" step="0.01" min="0" max="1" className={inputClass} value={formData.ponderado_pc || ''} onChange={e => handleChange('ponderado_pc', e.target.value ? Number(e.target.value) : undefined)} />
            </div>
            <div className="flex items-center gap-2 pt-6">
              <input type="checkbox" id="ont_modem" checked={formData.ont_modem ?? true} onChange={e => handleChange('ont_modem', e.target.checked)} className="w-4 h-4" />
              <label htmlFor="ont_modem" className="text-sm text-slate-700">ONT/MODEM</label>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex justify-end gap-3 pt-6 mt-6 border-t border-slate-200">
        <Button type="button" variant="secondary" onClick={onCancel} disabled={isSubmitting}>Cancelar</Button>
        <Button type="submit" isLoading={isSubmitting}>{initial ? 'Guardar Cambios' : 'Crear COPE'}</Button>
      </div>
    </form>
  );
};
