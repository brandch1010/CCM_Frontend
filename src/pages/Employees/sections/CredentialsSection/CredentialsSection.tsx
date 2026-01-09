import { useState } from 'react';
import { Key, Download, Users, Shield, AlertCircle } from 'lucide-react';
import type { Employee, GenerateCredentialsDTO, GenerateCredentialsResult } from '../../../../features/employees/types/employee.types';

interface CredentialsSectionProps {
  supervisors: Employee[];
  divisions: string[];
  onGenerate: (criteria: GenerateCredentialsDTO) => Promise<GenerateCredentialsResult | null>;
  isSubmitting: boolean;
}

export const CredentialsSection = ({
  supervisors,
  divisions,
  onGenerate,
  isSubmitting
}: CredentialsSectionProps) => {
  const [criteria, setCriteria] = useState<GenerateCredentialsDTO>({});
  const [result, setResult] = useState<GenerateCredentialsResult | null>(null);

  const handleGenerate = async () => {
    const res = await onGenerate(criteria);
    if (res) setResult(res);
  };

  const downloadCSV = () => {
    if (!result?.credentials.length) return;

    const headers = ['Nombre', 'Expediente', 'Usuario', 'Contraseña', 'Supervisor'];
    const rows = result.credentials.map(c => [
      c.full_name,
      c.expediente_tac,
      c.username,
      c.password,
      c.supervisor_name || ''
    ]);

    const csv = [headers, ...rows].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `credenciales_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const groupBySupervisor = () => {
    if (!result?.credentials.length) return {};
    return result.credentials.reduce((acc, cred) => {
      const key = cred.supervisor_name || 'Sin Supervisor';
      if (!acc[key]) acc[key] = [];
      acc[key].push(cred);
      return acc;
    }, {} as Record<string, typeof result.credentials>);
  };

  const reset = () => {
    setResult(null);
    setCriteria({});
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center">
          <Key size={20} className="text-violet-600" />
        </div>
        <div>
          <h3 className="font-semibold text-slate-900">Generación de Credenciales</h3>
          <p className="text-sm text-slate-500">Genera accesos para empleados sin usuario</p>
        </div>
      </div>

      {!result ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Por Supervisor</label>
              <select
                value={criteria.supervisor_id || ''}
                onChange={(e) => setCriteria({ ...criteria, supervisor_id: e.target.value ? Number(e.target.value) : undefined })}
                className="w-full px-4 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-slate-900"
              >
                <option value="">Todos</option>
                {supervisors.map(sup => (
                  <option key={sup.employee_id} value={sup.employee_id}>{sup.full_name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Por División</label>
              <select
                value={criteria.division || ''}
                onChange={(e) => setCriteria({ ...criteria, division: e.target.value || undefined })}
                className="w-full px-4 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-slate-900"
              >
                <option value="">Todas</option>
                {divisions.map(div => (
                  <option key={div} value={div}>{div}</option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={handleGenerate}
                disabled={isSubmitting || (!criteria.supervisor_id && !criteria.division)}
                className="w-full px-6 py-2 bg-violet-600 text-white rounded-xl hover:bg-violet-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isSubmitting && <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>}
                <Key size={16} />
                Generar
              </button>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <div className="flex items-start gap-2">
              <AlertCircle size={16} className="text-amber-600 mt-0.5" />
              <div className="text-sm text-amber-700">
                <p className="font-medium">Importante</p>
                <p>Solo se generarán credenciales para empleados que tengan expediente TAC y no tengan acceso actualmente.</p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-emerald-600">{result.total_generated}</p>
                <p className="text-xs text-slate-600">Generadas</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-amber-600">{result.skipped_no_expediente}</p>
                <p className="text-xs text-slate-600">Sin expediente</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-400">{result.skipped_already_has_access}</p>
                <p className="text-xs text-slate-600">Ya tienen acceso</p>
              </div>
            </div>
          </div>

          {result.total_generated > 0 && (
            <>
              <div className="flex justify-between items-center">
                <p className="text-sm font-medium text-slate-700">Credenciales generadas</p>
                <button
                  onClick={downloadCSV}
                  className="flex items-center gap-2 px-4 py-2 text-sm bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                >
                  <Download size={16} />
                  Descargar CSV
                </button>
              </div>

              <div className="max-h-96 overflow-y-auto border border-slate-200 rounded-xl">
                {Object.entries(groupBySupervisor()).map(([supervisor, creds]) => (
                  <div key={supervisor} className="border-b border-slate-100 last:border-b-0">
                    <div className="bg-slate-50 px-4 py-2 flex items-center gap-2">
                      <Shield size={14} className="text-violet-600" />
                      <span className="font-medium text-sm text-slate-700">{supervisor}</span>
                      <span className="text-xs text-slate-500">({creds.length})</span>
                    </div>
                    <table className="w-full text-xs">
                      <thead className="bg-slate-50/50">
                        <tr>
                          <th className="px-4 py-2 text-left font-medium text-slate-600">Nombre</th>
                          <th className="px-4 py-2 text-left font-medium text-slate-600">Usuario</th>
                          <th className="px-4 py-2 text-left font-medium text-slate-600">Contraseña</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {creds.map(cred => (
                          <tr key={cred.employee_id}>
                            <td className="px-4 py-2">{cred.full_name}</td>
                            <td className="px-4 py-2 font-mono text-slate-900">{cred.username}</td>
                            <td className="px-4 py-2 font-mono text-emerald-600">{cred.password}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ))}
              </div>
            </>
          )}

          <div className="flex justify-end">
            <button onClick={reset} className="px-6 py-2 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-colors">
              Nueva generación
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
