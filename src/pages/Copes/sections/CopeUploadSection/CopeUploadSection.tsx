/**
 * Sección de carga masiva de COPEs
 */
import { Download, CheckCircle2, XCircle, AlertTriangle, Copy } from 'lucide-react';
import { CopeDropzone } from './components/CopeDropzone';
import type { CopeUploadResult, CopeUploadBatch } from '../../../../features/copes/types/cope.types';

interface CopeUploadSectionProps {
  isUploading: boolean;
  uploadResult: CopeUploadResult | null;
  batches: CopeUploadBatch[];
  onUpload: (file: File) => void;
  onDownloadTemplate: () => void;
  onClearResult: () => void;
}

export const CopeUploadSection = ({
  isUploading,
  uploadResult,
  batches,
  onUpload,
  onDownloadTemplate,
  onClearResult,
}: CopeUploadSectionProps) => {
  const formatDate = (dateString: string) => {
  try {
    // Quitamos la "Z" para que JavaScript NO la interprete como UTC
    const localDateStr = dateString.replace('Z', '');
    const date = new Date(localDateStr);

    if (isNaN(date.getTime())) {
      return 'Fecha inválida';
    }

    return date.toLocaleString('es-MX', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  } catch (error) {
    console.error('Error formateando fecha:', dateString, error);
    return 'Fecha inválida';
  }
};

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      'COMPLETED': 'bg-emerald-100 text-emerald-800',
      'PARTIAL': 'bg-amber-100 text-amber-800',
      'FAILED': 'bg-rose-100 text-rose-800',
      'PROCESSING': 'bg-sky-100 text-sky-800',
    };
    const labels: Record<string, string> = {
      'COMPLETED': 'Completado',
      'PARTIAL': 'Parcial',
      'FAILED': 'Fallido',
      'PROCESSING': 'Procesando',
    };
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[status] || 'bg-slate-100 text-slate-800'}`}>
        {labels[status] || status}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Área de carga */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Carga Masiva de COPEs</h2>
            <p className="text-sm text-slate-500">Sube un archivo Excel con el catálogo de centros de trabajo</p>
          </div>
          <button
            onClick={onDownloadTemplate}
            className="flex items-center gap-2 px-4 py-2 text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors font-medium"
          >
            <Download size={18} />
            Descargar Plantilla
          </button>
        </div>

        <CopeDropzone
          onFileSelect={onUpload}
          isUploading={isUploading}
        />
      </div>

      {/* Resultado de la carga */}
      {uploadResult && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-900">Resultado de Importación</h3>
            <button
              onClick={onClearResult}
              className="text-sm text-slate-500 hover:text-slate-700"
            >
              Cerrar
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-slate-50 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-200 rounded-lg flex items-center justify-center">
                  <Copy className="text-slate-600" size={20} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">{uploadResult.total_records}</p>
                  <p className="text-sm text-slate-500">Total</p>
                </div>
              </div>
            </div>
            
            <div className="bg-emerald-50 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-200 rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="text-emerald-600" size={20} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-emerald-900">{uploadResult.successful_records}</p>
                  <p className="text-sm text-emerald-600">Exitosos</p>
                </div>
              </div>
            </div>
            
            <div className="bg-rose-50 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-rose-200 rounded-lg flex items-center justify-center">
                  <XCircle className="text-rose-600" size={20} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-rose-900">{uploadResult.failed_records}</p>
                  <p className="text-sm text-rose-600">Fallidos</p>
                </div>
              </div>
            </div>
            
            <div className="bg-amber-50 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-200 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="text-amber-600" size={20} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-amber-900">{uploadResult.duplicate_records}</p>
                  <p className="text-sm text-amber-600">Duplicados</p>
                </div>
              </div>
            </div>
          </div>

          {/* Info del batch */}
          <div className="flex items-center justify-between text-sm text-slate-500 mb-4">
            <span>Batch ID: <code className="bg-slate-100 px-2 py-0.5 rounded">{uploadResult.batch_id}</code></span>
            <span>Tiempo de procesamiento: {uploadResult.processing_time_ms}ms</span>
          </div>

          {/* Errores */}
          {uploadResult.errors && uploadResult.errors.length > 0 && (
            <div className="mt-4">
              <h4 className="font-medium text-slate-900 mb-3">Errores encontrados ({uploadResult.errors.length})</h4>
              <div className="max-h-60 overflow-y-auto border border-slate-200 rounded-xl">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 sticky top-0">
                    <tr>
                      <th className="px-4 py-2 text-left font-medium text-slate-600">Fila</th>
                      <th className="px-4 py-2 text-left font-medium text-slate-600">Error</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {uploadResult.errors.slice(0, 50).map((err, idx) => (
                      <tr key={idx} className="hover:bg-slate-50">
                        <td className="px-4 py-2 text-slate-600">{err.row || '-'}</td>
                        <td className="px-4 py-2 text-rose-600">{err.errors.join(', ')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {uploadResult.errors.length > 50 && (
                  <div className="px-4 py-2 text-center text-slate-500 bg-slate-50 border-t">
                    ... y {uploadResult.errors.length - 50} errores más
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Historial de cargas */}
      {batches.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Historial de Cargas</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="px-4 py-3 text-left font-medium text-slate-600">Archivo</th>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">Fecha</th>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">Estado</th>
                  <th className="px-4 py-3 text-right font-medium text-slate-600">Registros</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {batches.map((batch) => (
                  <tr key={batch.batch_id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <p className="font-medium text-slate-900">{batch.filename}</p>
                      <p className="text-xs text-slate-500">{batch.batch_id}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {formatDate(batch.created_at)}
                    </td>
                    <td className="px-4 py-3">
                      {getStatusBadge(batch.status)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="text-emerald-600">{batch.successful_records}</span>
                      <span className="text-slate-400"> / </span>
                      <span className="text-slate-600">{batch.total_records}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
