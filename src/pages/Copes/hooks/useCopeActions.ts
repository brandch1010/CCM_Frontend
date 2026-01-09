import { useState, useCallback } from 'react';
import { copeApi } from '../../../features/copes/api/copeApi';
import type { CreateCopeDTO, UpdateCopeDTO } from '../../../features/copes/types/cope.types';

export const useCopeActions = (
  onSuccess?: () => void,
  onError?: (error: string) => void
) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const createCope = useCallback(async (data: CreateCopeDTO): Promise<boolean> => {
    try {
      setIsSubmitting(true);
      const response = await copeApi.create(data);
      if (response.success) { onSuccess?.(); return true; }
      onError?.(response.error || 'Error al crear');
      return false;
    } catch { onError?.('Error de conexión'); return false; }
    finally { setIsSubmitting(false); }
  }, [onSuccess, onError]);

  const updateCope = useCallback(async (id: number, data: UpdateCopeDTO): Promise<boolean> => {
    try {
      setIsSubmitting(true);
      const response = await copeApi.update(id, data);
      if (response.success) { onSuccess?.(); return true; }
      onError?.(response.error || 'Error al actualizar');
      return false;
    } catch { onError?.('Error de conexión'); return false; }
    finally { setIsSubmitting(false); }
  }, [onSuccess, onError]);

  const deleteCope = useCallback(async (id: number): Promise<boolean> => {
    try {
      setIsSubmitting(true);
      const response = await copeApi.delete(id);
      if (response.success) { onSuccess?.(); return true; }
      onError?.(response.error || 'Error al eliminar');
      return false;
    } catch { onError?.('Error de conexión'); return false; }
    finally { setIsSubmitting(false); }
  }, [onSuccess, onError]);

  const deactivateCope = useCallback(async (id: number): Promise<boolean> => {
    try {
      setIsSubmitting(true);
      const response = await copeApi.deactivate(id);
      if (response.success) { onSuccess?.(); return true; }
      onError?.(response.error || 'Error al desactivar');
      return false;
    } catch { onError?.('Error de conexión'); return false; }
    finally { setIsSubmitting(false); }
  }, [onSuccess, onError]);

  const activateCope = useCallback(async (id: number): Promise<boolean> => {
    try {
      setIsSubmitting(true);
      const response = await copeApi.activate(id);
      if (response.success) { onSuccess?.(); return true; }
      onError?.(response.error || 'Error al activar');
      return false;
    } catch { onError?.('Error de conexión'); return false; }
    finally { setIsSubmitting(false); }
  }, [onSuccess, onError]);

  return { isSubmitting, createCope, updateCope, deleteCope, deactivateCope, activateCope };
};
