import { memo } from 'react';
import { Edit2, UserX, Shield, User, Phone, MapPin, Key } from 'lucide-react';
import { Pagination } from '../../components/Pagination';
import type { Employee, PaginationInfo } from '../../../../features/employees/types/employee.types';

interface EmployeeListSectionProps {
  employees: Employee[];
  pagination: PaginationInfo | null;
  loading: boolean;
  onEdit: (employee: Employee) => void;
  onDeactivate: (id: number) => void;
  onGenerateAccess: (employee: Employee) => void;
  onPageChange: (page: number) => void;
}

/**
 * Fila de empleado memorizada
 */
const EmployeeRow = memo(({ 
  emp, 
  onEdit, 
  onDeactivate, 
  onGenerateAccess 
}: { 
  emp: Employee; 
  onEdit: (e: Employee) => void;
  onDeactivate: (id: number) => void;
  onGenerateAccess: (e: Employee) => void;
}) => (
  <tr className="hover:bg-slate-50 transition-colors">
    <td className="px-6 py-3">
      <div className="flex items-center gap-3">
        <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${
          emp.employee_type === 'SUPERVISOR' ? 'bg-violet-100' : 'bg-slate-100'
        }`}>
          {emp.employee_type === 'SUPERVISOR' 
            ? <Shield size={16} className="text-violet-600" />
            : <User size={16} className="text-slate-600" />
          }
        </div>
        <div className="min-w-0">
          <p className="font-medium text-slate-900 text-sm truncate">{emp.full_name}</p>
          {emp.phone && (
            <p className="text-xs text-slate-500 flex items-center gap-1">
              <Phone size={10} />
              {emp.phone}
            </p>
          )}
        </div>
      </div>
    </td>
    <td className="px-6 py-3">
      <span className={`text-sm ${emp.expediente_tac ? 'text-slate-900 font-mono' : 'text-slate-400 italic'}`}>
        {emp.expediente_tac || 'Sin exp.'}
      </span>
    </td>
    <td className="px-6 py-3">
      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
        emp.employee_type === 'SUPERVISOR' 
          ? 'bg-violet-100 text-violet-700' 
          : 'bg-slate-100 text-slate-700'
      }`}>
        {emp.employee_type === 'SUPERVISOR' ? 'Sup' : 'Téc'}
        {emp.technicians_count !== undefined && emp.technicians_count > 0 && (
          <span className="ml-0.5 bg-violet-200 text-violet-800 px-1 rounded-full text-[10px]">
            {emp.technicians_count}
          </span>
        )}
      </span>
    </td>
    <td className="px-6 py-3">
      <div className="text-sm max-w-[150px]">
        {emp.division && <p className="text-slate-900 truncate">{emp.division}</p>}
        {emp.area && (
          <p className="text-xs text-slate-500 flex items-center gap-1 truncate">
            <MapPin size={10} className="flex-shrink-0" />
            {emp.area}
          </p>
        )}
      </div>
    </td>
    <td className="px-6 py-3">
      <span className="text-sm text-slate-600 truncate block max-w-[150px]">
        {emp.supervisor_name || '-'}
      </span>
    </td>
    <td className="px-6 py-3">
      {emp.has_user_access ? (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
          <Key size={10} />
          Sí
        </span>
      ) : (
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-500">
          No
        </span>
      )}
    </td>
    <td className="px-6 py-3">
      <div className="flex items-center justify-end gap-0.5">
        {!emp.has_user_access && (emp.expediente_tac || emp.employee_type === 'SUPERVISOR') && (
          <button
            onClick={() => onGenerateAccess(emp)}
            className={`p-1.5 rounded-lg transition-colors ${
              emp.expediente_tac 
                ? 'text-emerald-600 hover:bg-emerald-50' 
                : 'text-violet-600 hover:bg-violet-50'
            }`}
            title={emp.expediente_tac ? 'Generar acceso' : 'Generar acceso (requiere usuario)'}
          >
            <Key size={15} />
          </button>
        )}
        <button
          onClick={() => onEdit(emp)}
          className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          title="Editar"
        >
          <Edit2 size={15} />
        </button>
        <button
          onClick={() => onDeactivate(emp.employee_id)}
          className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
          title="Desactivar"
        >
          <UserX size={15} />
        </button>
      </div>
    </td>
  </tr>
));

EmployeeRow.displayName = 'EmployeeRow';

export const EmployeeListSection = ({
  employees,
  pagination,
  loading,
  onEdit,
  onDeactivate,
  onGenerateAccess,
  onPageChange
}: EmployeeListSectionProps) => {
  
  if (loading && employees.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-12 shadow-sm border border-slate-100">
        <div className="flex justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900"></div>
        </div>
      </div>
    );
  }

  if (!loading && employees.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-12 shadow-sm border border-slate-100 text-center">
        <User size={48} className="mx-auto text-slate-300 mb-4" />
        <p className="text-slate-500">No se encontraron empleados</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-slate-900">Lista de Empleados</h3>
          <p className="text-sm text-slate-500">
            {pagination ? `${pagination.total.toLocaleString()} registros` : `${employees.length} registros`}
          </p>
        </div>
        {loading && (
          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-slate-400"></div>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Empleado</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Exp.</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Tipo</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Ubicación</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Supervisor</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Acceso</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {employees.map((emp) => (
              <EmployeeRow
                key={emp.employee_id}
                emp={emp}
                onEdit={onEdit}
                onDeactivate={onDeactivate}
                onGenerateAccess={onGenerateAccess}
              />
            ))}
          </tbody>
        </table>
      </div>

      {pagination && pagination.totalPages > 1 && (
        <Pagination 
          pagination={pagination} 
          onPageChange={onPageChange}
          loading={loading}
        />
      )}
    </div>
  );
};