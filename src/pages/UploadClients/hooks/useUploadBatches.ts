/**
 * Hook para gestionar el historial de cargas (batches)
 * 
 * @module pages/UploadClients/hooks/useUploadBatches
 */
import { useState, useEffect, useCallback } from 'react';
import { uploadApi } from '../../../features/upload/api/uploadApi';
import type { UploadBatch } from '../../../features/upload/types/upload.types';

interface UseUploadBatchesReturn {
  /** Lista de batches */
  batches: UploadBatch[];
  /** Batch seleccionado actualmente */
  selectedBatch: UploadBatch | null;
  /** Indica si está cargando */
  loading: boolean;
  /** Mensaje de error si existe */
  error: string;
  /** Actualiza el batch seleccionado */
  setSelectedBatch: (batch: UploadBatch | null) => void;
  /** Actualiza el mensaje de error */
  setError: (error: string) => void;
  /** Carga o recarga la lista de batches */
  loadBatches: () => Promise<UploadBatch[]>;
  /** Recarga los datos */
  refresh: () => Promise<void>;
}

/**
 * Hook para gestionar el historial de cargas
 * 
 * @returns Estado y funciones para manejar batches
 * 
 * @example
 * const { batches, loading, loadBatches } = useUploadBatches();
 * 
 * // Recargar después de una nueva carga
 * await loadBatches();
 */
export const useUploadBatches = (): UseUploadBatchesReturn => {
  const [batches, setBatches] = useState<UploadBatch[]>([]);
  const [selectedBatch, setSelectedBatch] = useState<UploadBatch | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  /**
   * Carga la lista de batches desde la API
   */
  const loadBatches = useCallback(async (): Promise<UploadBatch[]> => {
    try {
      setLoading(true);
      setError('');

      const response = await uploadApi.getBatches({ limit: 50 });

      if (response.success) {
        const data = response.data || [];
        setBatches(data);

        // Si no hay batch seleccionado, seleccionar el primero
        if (!selectedBatch && data.length > 0) {
          setSelectedBatch(data[0]);
        }

        return data;
      } else {
        setError(response.error || 'Error al cargar historial');
        return [];
      }
    } catch {
      setError('Error al conectar con el servidor');
      return [];
    } finally {
      setLoading(false);
    }
  }, [selectedBatch]);

  /**
   * Recarga los datos (alias de loadBatches para claridad)
   */
  const refresh = useCallback(async () => {
    await loadBatches();
  }, [loadBatches]);

  // Cargar datos al montar el componente
  useEffect(() => {
    loadBatches();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    batches,
    selectedBatch,
    loading,
    error,
    setSelectedBatch,
    setError,
    loadBatches,
    refresh,
  };
};
