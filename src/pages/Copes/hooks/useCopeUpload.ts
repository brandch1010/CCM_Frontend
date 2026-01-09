/**
 * Hook para carga masiva de COPEs
 */
import { useState, useCallback } from 'react';
import { copeApi } from '../../../features/copes/api/copeApi';
import type { 
  CopeUploadResult, 
  CopeUploadBatch 
} from '../../../features/copes/types/cope.types';

interface UseCopeUploadReturn {
  isUploading: boolean;
  uploadResult: CopeUploadResult | null;
  batches: CopeUploadBatch[];
  loadingBatches: boolean;
  uploadFile: (file: File) => Promise<boolean>;
  loadBatches: () => Promise<void>;
  downloadTemplate: () => Promise<void>;
  clearResult: () => void;
}

export const useCopeUpload = (
  onSuccess?: () => void,
  onError?: (error: string) => void
): UseCopeUploadReturn => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadResult, setUploadResult] = useState<CopeUploadResult | null>(null);
  const [batches, setBatches] = useState<CopeUploadBatch[]>([]);
  const [loadingBatches, setLoadingBatches] = useState(false);

  /**
   * Sube un archivo Excel de COPEs
   */
  const uploadFile = useCallback(async (file: File): Promise<boolean> => {
    try {
      setIsUploading(true);
      setUploadResult(null);
      
      const response = await copeApi.upload(file);
      
      if (response.success && response.data) {
        setUploadResult(response.data);
        onSuccess?.();
        return true;
      } else {
        onError?.(response.error || 'Error al procesar archivo');
        return false;
      }
    } catch {
      onError?.('Error de conexión');
      return false;
    } finally {
      setIsUploading(false);
    }
  }, [onSuccess, onError]);

  /**
   * Carga el historial de batches
   */
  const loadBatches = useCallback(async (): Promise<void> => {
    try {
      setLoadingBatches(true);
      const response = await copeApi.getBatches(20);
      
      if (response.success && response.data) {
        setBatches(response.data);
      }
    } catch {
      console.error('Error cargando historial de batches');
    } finally {
      setLoadingBatches(false);
    }
  }, []);

  /**
   * Descarga la plantilla de Excel
   */
  const downloadTemplate = useCallback(async (): Promise<void> => {
    try {
      await copeApi.downloadTemplate();
    } catch {
      onError?.('Error al descargar plantilla');
    }
  }, [onError]);

  /**
   * Limpia el resultado de la última carga
   */
  const clearResult = useCallback(() => {
    setUploadResult(null);
  }, []);

  return {
    isUploading,
    uploadResult,
    batches,
    loadingBatches,
    uploadFile,
    loadBatches,
    downloadTemplate,
    clearResult,
  };
};
