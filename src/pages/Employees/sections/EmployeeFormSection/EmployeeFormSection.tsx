import { useState, useEffect } from 'react';
import type { Employee, CreateEmployeeDTO, UpdateEmployeeDTO } from '../../../../features/employees/types/employee.types';

interface EmployeeFormSectionProps {
  initial?: Employee | null;
  supervisors: Employee[];
  onSubmit: (data: CreateEmployeeDTO | UpdateEmployeeDTO) => Promise<void>;
  onCancel: () => void;
  isSubmitting: boolean;
}

export const EmployeeFormSection = ({
  initial,
  supervisors,
  onSubmit,
  onCancel,
  isSubmitting
}: EmployeeFormSectionProps) => {
  const [formData, setFormData] = useState<CreateEmployeeDTO>({
    full_name: '',
    first_name: '',
    last_name_paterno: '',
    last_name_materno: '',
    expediente_tac: '',
    employee_number: '',
    phone: '',
    division: '',
    area: '',
    centro_trabajo: '',
    employee_type: 'TECNICO',
    supervisor_id: undefined
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initial) {
      setFormData({
        full_name: initial.full_name,
        first_name: initial.first_name || '',
        last_name_paterno: initial.last_name_paterno || '',
        last_name_materno: initial.last_name_materno || '',
        expediente_tac: initial.expediente_tac || '',
        employee_number: initial.employee_number || '',
        phone: initial.phone || '',
        division: initial.division || '',
        area: initial.area || '',
        centro_trabajo: initial.centro_trabajo || '',
        employee_type: initial.employee_type,
        supervisor_id: initial.supervisor_id || undefined
      });
    }
  }, [initial]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.full_name?.trim()) {
      newErrors.full_name = 'El nombre es requerido';
    } else if (formData.full_name.length < 3) {
      newErrors.full_name = 'El nombre debe tener al menos 3 caracteres';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    await onSubmit(formData);
  };

  const handleChange = (field: keyof CreateEmployeeDTO) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const value = e.target.value;
    setFormData(prev => ({ 
      ...prev, 
      [field]: field === 'supervisor_id' ? (value ? Number(value) : undefined) : value 
    }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const inputClass = "w-full px-4 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-slate-900 focus:border-transparent";
  const labelClass = "block text-sm font-medium text-slate-700 mb-1";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Datos personales */}
      <div>
        <h4 className="text-sm font-semibold text-slate-900 mb-3">Datos Personales</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className={labelClass}>Nombre Completo *</label>
            <input
              type="text"
              value={formData.full_name}
              onChange={handleChange('full_name')}
              className={`${inputClass} ${errors.full_name ? 'border-rose-500' : ''}`}
              placeholder="Nombre completo del empleado"
            />
            {errors.full_name && <p className="text-rose-500 text-xs mt-1">{errors.full_name}</p>}
          </div>
          <div>
            <label className={labelClass}>Nombre(s)</label>
            <input type="text" value={formData.first_name || ''} onChange={handleChange('first_name')} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Apellido Paterno</label>
            <input type="text" value={formData.last_name_paterno || ''} onChange={handleChange('last_name_paterno')} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Apellido Materno</label>
            <input type="text" value={formData.last_name_materno || ''} onChange={handleChange('last_name_materno')} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Teléfono</label>
            <input type="text" value={formData.phone || ''} onChange={handleChange('phone')} className={inputClass} placeholder="10 dígitos" />
          </div>
        </div>
      </div>

      {/* Identificación */}
      <div>
        <h4 className="text-sm font-semibold text-slate-900 mb-3">Identificación</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Expediente TAC</label>
            <input type="text" value={formData.expediente_tac || ''} onChange={handleChange('expediente_tac')} className={inputClass} placeholder="Número de expediente" />
          </div>
          <div>
            <label className={labelClass}>No. de Empleado</label>
            <input type="text" value={formData.employee_number || ''} onChange={handleChange('employee_number')} className={inputClass} />
          </div>
        </div>
      </div>

      {/* Ubicación */}
      <div>
        <h4 className="text-sm font-semibold text-slate-900 mb-3">Ubicación</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className={labelClass}>División</label>
            <input type="text" value={formData.division || ''} onChange={handleChange('division')} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Área</label>
            <input type="text" value={formData.area || ''} onChange={handleChange('area')} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Centro de Trabajo</label>
            <input type="text" value={formData.centro_trabajo || ''} onChange={handleChange('centro_trabajo')} className={inputClass} />
          </div>
        </div>
      </div>

      {/* Clasificación */}
      <div>
        <h4 className="text-sm font-semibold text-slate-900 mb-3">Clasificación</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Tipo de Empleado</label>
            <select value={formData.employee_type} onChange={handleChange('employee_type')} className={inputClass}>
              <option value="TECNICO">Técnico</option>
              <option value="SUPERVISOR">Supervisor</option>
            </select>
          </div>
          {formData.employee_type === 'TECNICO' && (
            <div>
              <label className={labelClass}>Supervisor</label>
              <select value={formData.supervisor_id || ''} onChange={handleChange('supervisor_id')} className={inputClass}>
                <option value="">Sin asignar</option>
                {supervisors.map(sup => (
                  <option key={sup.employee_id} value={sup.employee_id}>{sup.full_name}</option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Botones */}
      <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="px-6 py-2.5 text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl font-medium transition-colors disabled:opacity-50"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-6 py-2.5 text-white bg-slate-900 hover:bg-slate-800 rounded-xl font-medium transition-colors disabled:opacity-50 flex items-center gap-2"
        >
          {isSubmitting && <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>}
          {initial ? 'Guardar Cambios' : 'Crear Empleado'}
        </button>
      </div>
    </form>
  );
};
