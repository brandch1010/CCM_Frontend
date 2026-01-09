import { useState, useRef } from 'react';
import { Upload, FileSpreadsheet, AlertCircle, CheckCircle2, Users, Shield } from 'lucide-react';
import { employeeApi } from '../../../../features/employees/api/employeeApi';
import type { UploadPreviewResponse, EmployeeUploadResult } from '../../../../features/employees/types/employee.types';

interface EmployeeUploadSectionProps {
  onUploadComplete: () => void;
  onError: (error: string) => void;
}

export const EmployeeUploadSection = ({ onUploadComplete, onError }: EmployeeUploadSectionProps) => {
  const [file, setFile] = useState<File | null>(null);
  const [sheetName, setSheetName] = useState('FUERZA DE TRABAJO');
  const [preview, setPreview] = useState<UploadPreviewResponse | null>(null);
  const [result, setResult] = useState<EmployeeUploadResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<'select' | 'preview' | 'result'>('select');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    setFile(selectedFile);
    setLoading(true);
    setResult(null);

    const response = await employeeApi.uploadPreview(selectedFile, sheetName);
    setLoading(false);

    if (response.success && response.data) {
      setPreview(response.data);
      setStep('preview');
    } else {
      onError(response.error || 'Error al previsualizar');
      setFile(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setLoading(true);
    const response = await employeeApi.upload(file, sheetName);
    setLoading(false);

    if (response.success && response.data) {
      setResult(response.data);
      setStep('result');
      onUploadComplete();
    } else {
      onError(response.error || 'Error al cargar');
    }
  };

  const reset = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setStep('select');
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
          <Upload size={20} className="text-emerald-600" />
        </div>
        <div>
          <h3 className="font-semibold text-slate-900">Carga Masiva desde Excel</h3>
          <p className="text-sm text-slate-500">Importa empleados desde archivo Excel</p>
        </div>
      </div>

      {step === 'select' && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nombre de la hoja</label>
            <input
              type="text"
              value={sheetName}
              onChange={(e) => setSheetName(e.target.value)}
              className="w-full px-4 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-slate-900"
              placeholder="FUERZA DE TRABAJO"
            />
            <p className="text-xs text-slate-500 mt-1">Nombre exacto de la hoja en el archivo Excel</p>
          </div>

          <div
            onClick={() => inputRef.current?.click()}
            className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center cursor-pointer hover:border-slate-400 transition-colors"
          >
            <FileSpreadsheet size={40} className="mx-auto text-slate-400 mb-3" />
            <p className="text-slate-600 font-medium">Selecciona un archivo Excel</p>
            <p className="text-sm text-slate-500">.xlsx, .xls</p>
            <input
              ref={inputRef}
              type="file"
              accept=".xlsx,.xls"
              onChange={handleFileSelect}
              className="hidden"
            />
          </div>
        </div>
      )}

      {step === 'preview' && preview && (
        <div className="space-y-4">
          {/* Estadísticas del archivo */}
          <div className="bg-slate-50 rounded-xl p-4">
            <p className="text-sm font-medium text-slate-700 mb-3">Análisis del archivo</p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-slate-900">{preview.file_stats?.total_in_file || preview.total_rows}</p>
                <p className="text-xs text-slate-500">Total en archivo</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-600">{preview.file_stats?.unique_names || preview.total_rows}</p>
                <p className="text-xs text-slate-500">Nombres únicos</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-amber-600">{preview.file_stats?.duplicates_in_file || 0}</p>
                <p className="text-xs text-slate-500">Duplicados</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-rose-600">{preview.file_stats?.empty_names || 0}</p>
                <p className="text-xs text-slate-500">Sin nombre</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-violet-600">{preview.unique_supervisors}</p>
                <p className="text-xs text-slate-500">Supervisores</p>
              </div>
            </div>
          </div>

          {/* Info de hojas */}
          <div className="flex items-center gap-4 text-sm text-slate-600">
            <span><strong>Hoja usada:</strong> {preview.sheet_used}</span>
            <span><strong>Hojas disponibles:</strong> {preview.sheets_available.length}</span>
          </div>

          {/* Duplicados encontrados */}
          {preview.file_stats?.duplicates_in_file > 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <div className="flex items-center gap-2 text-amber-700 mb-2">
                <AlertCircle size={16} />
                <span className="font-medium">{preview.file_stats.duplicates_in_file} nombres duplicados en el archivo</span>
              </div>
              {preview.file_stats.sample_duplicates && preview.file_stats.sample_duplicates.length > 0 && (
                <div className="text-sm text-amber-600">
                  <p className="mb-1">Ejemplos:</p>
                  <ul className="list-disc list-inside">
                    {preview.file_stats.sample_duplicates.slice(0, 5).map((name, i) => (
                      <li key={i} className="truncate">{name}</li>
                    ))}
                    {preview.file_stats.sample_duplicates.length > 5 && (
                      <li>...y {preview.file_stats.sample_duplicates.length - 5} más</li>
                    )}
                  </ul>
                </div>
              )}
            </div>
          )}

          <div>
            <p className="text-sm font-medium text-slate-700 mb-2">Vista previa (primeros 10)</p>
            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-xs">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-3 py-2 text-left">Nombre</th>
                    <th className="px-3 py-2 text-left">Expediente</th>
                    <th className="px-3 py-2 text-left">División</th>
                    <th className="px-3 py-2 text-left">Supervisor</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {preview.sample_rows.map((row, i) => (
                    <tr key={i}>
                      <td className="px-3 py-2">{row.full_name}</td>
                      <td className="px-3 py-2 font-mono">{row.expediente_tac || '-'}</td>
                      <td className="px-3 py-2">{row.division || '-'}</td>
                      <td className="px-3 py-2 truncate max-w-[150px]">{row.supervisor_name_raw || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button onClick={reset} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-xl transition-colors">
              Cancelar
            </button>
            <button
              onClick={handleUpload}
              disabled={loading}
              className="px-6 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              {loading && <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>}
              Cargar {preview.total_rows} registros
            </button>
          </div>
        </div>
      )}

      {step === 'result' && result && (
        <div className="space-y-4">
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
            <div className="flex items-center gap-2 text-emerald-700 mb-3">
              <CheckCircle2 size={20} />
              <span className="font-semibold">Carga completada</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-sky-600">{result.technicians_created}</p>
                <p className="text-xs text-slate-600 flex items-center justify-center gap-1"><Users size={12} /> Técnicos</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-violet-600">{result.supervisors_created}</p>
                <p className="text-xs text-slate-600 flex items-center justify-center gap-1"><Shield size={12} /> Supervisores</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-amber-600">{result.duplicates_skipped}</p>
                <p className="text-xs text-slate-600">Duplicados</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-rose-600">{result.errors.length}</p>
                <p className="text-xs text-slate-600">Errores</p>
              </div>
            </div>
          </div>

          {result.errors.length > 0 && (
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-4">
              <p className="font-medium text-rose-700 mb-2">Errores ({result.errors.length})</p>
              <div className="max-h-40 overflow-y-auto text-sm text-rose-600 space-y-1">
                {result.errors.slice(0, 20).map((err, i) => (
                  <p key={i}>Fila {err.row}: {err.full_name} - {err.errors.join(', ')}</p>
                ))}
                {result.errors.length > 20 && <p>...y {result.errors.length - 20} más</p>}
              </div>
            </div>
          )}

          <div className="flex justify-end">
            <button onClick={reset} className="px-6 py-2 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-colors">
              Nueva carga
            </button>
          </div>
        </div>
      )}

      {loading && step === 'select' && (
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900"></div>
          <span className="ml-3 text-slate-600">Analizando archivo...</span>
        </div>
      )}
    </div>
  );
};