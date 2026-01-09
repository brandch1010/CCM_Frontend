/**
 * Hook para manejar la carga de archivos de clientes
 * 
 * @module pages/UploadClients/hooks/useFileUpload
 */
import { useState, useCallback } from 'react';
import { uploadApi } from '../../../features/upload/api/uploadApi';
import { validateUploadFile } from '../../../features/upload/utils/validators';
import type { UploadResult, LogEntry } from '../../../features/upload/types/upload.types';

interface UseFileUploadReturn {
  /** Indica si hay una carga en progreso */
  isProcessing: boolean;
  /** Progreso de la carga (0-100) */
  uploadProgress: number;
  /** Resultado de la última carga exitosa */
  uploadResult: UploadResult | null;
  /** Función para subir un archivo */
  uploadFile: (file: File) => Promise<void>;
  /** Función para limpiar el resultado */
  resetResult: () => void;
}

/**
 * Hook para manejar la carga de archivos
 * 
 * @param onSuccess - Callback cuando la carga es exitosa (recibe batchId)
 * @param onError - Callback cuando hay un error (recibe mensaje)
 * @returns Estado y funciones de carga
 * 
 * @example
 * const { isProcessing, uploadFile, uploadResult } = useFileUpload(
 *   (batchId) => console.log('Éxito:', batchId),
 *   (error) => console.error('Error:', error)
 * );
 */
export const useFileUpload = (
  onSuccess?: (batchId: string) => void,
  onError?: (error: string) => void
): UseFileUploadReturn => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadResult, setUploadResult] = useState<UploadResult | null>(null);

  const uploadFile = useCallback(async (file: File) => {
    
    // 1. Validar archivo antes de subir
    const validation = validateUploadFile(file);
    if (!validation.isValid) {
      onError?.(validation.error || 'Archivo inválido');
      return;
    }

    // 2. Iniciar estado de carga
    setIsProcessing(true);
    setUploadProgress(0);
    setUploadResult(null);

    try {
      // 3. Preparar FormData
      const formData = new FormData();
      formData.append('file', file);

      // 4. Llamar API con callback de progreso
      const response = await uploadApi.uploadFile(formData, (progress) => {
        setUploadProgress(progress);
      });

      // 5. Verificar respuesta
      if (!response.success || !response.data) {
        onError?.(response.error || 'Error al procesar archivo');
        return;
      }

      const data = response.data;

      // 6. Construir logs para la UI
      const logs: LogEntry[] = buildLogEntries(file.name, data);

      // 7. Construir resultado para la UI
      const result: UploadResult = {
        batchId: data.batch_id,
        filename: file.name,
        totalRecords: data.total_records,
        successful: data.successful_records,
        failed: data.failed_records,
        duplicates: data.duplicate_records,
        processingTime: data.processing_time_ms,
        logs,
        errors: data.errors,
      };

      // 8. Actualizar estado y notificar éxito
      setUploadResult(result);
      onSuccess?.(data.batch_id);

    } catch {
      onError?.('Error inesperado al procesar el archivo');
    } finally {
      setIsProcessing(false);
      setUploadProgress(0);
    }
  }, [onSuccess, onError]);

  const resetResult = useCallback(() => {
    setUploadResult(null);
    setUploadProgress(0);
  }, []);

  return {
    isProcessing,
    uploadProgress,
    uploadResult,
    uploadFile,
    resetResult,
  };
};

/**
 * Construye las entradas de log basadas en el resultado del procesamiento
 */
function buildLogEntries(
  filename: string,
  data: {
    successful_records: number;
    failed_records: number;
    duplicate_records: number;
    processing_time_ms: number;
  }
): LogEntry[] {
  const logs: LogEntry[] = [];
  const now = () => new Date().toISOString();

  // Log de inicio
  logs.push({
    type: 'info',
    message: 'Inicio de procesamiento',
    timestamp: now(),
  });

  // Log de validación
  logs.push({
    type: 'success',
    message: `Archivo "${filename}" validado correctamente`,
    timestamp: now(),
  });

  // Log de registros exitosos
  if (data.successful_records > 0) {
    logs.push({
      type: 'success',
      message: `${data.successful_records} registros importados exitosamente`,
      timestamp: now(),
    });
  }

  // Log de duplicados
  if (data.duplicate_records > 0) {
    logs.push({
      type: 'warning',
      message: `${data.duplicate_records} registros duplicados omitidos`,
      timestamp: now(),
    });
  }

  // Log de errores
  if (data.failed_records > 0) {
    logs.push({
      type: 'error',
      message: `${data.failed_records} registros con errores de validación`,
      timestamp: now(),
    });
  }

  // Log de finalización
  logs.push({
    type: 'info',
    message: `Procesamiento completado en ${data.processing_time_ms}ms`,
    timestamp: now(),
  });

  return logs;
}
