import { useState, useCallback } from 'react';
import { supervisorApi } from '../../../features/supervisor/api/supervisorApi';

interface UseSupervisorActionsReturn {
  isSubmitting: boolean;
  approveVisit: (assignmentId: number, notes?: string) => Promise<boolean>;
  rejectVisit: (assignmentId: number, notes?: string) => Promise<boolean>;
  cancelVisit: (assignmentId: number, reason?: string) => Promise<boolean>;
}

export const useSupervisorActions = (
  onSuccess?: () => void,
  onError?: (error: string) => void
): UseSupervisorActionsReturn => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const approveVisit = useCallback(async (assignmentId: number, notes?: string): Promise<boolean> => {
    setIsSubmitting(true);
    
    const response = await supervisorApi.reviewVisit(assignmentId, {
      approval: 'APROBADO',
      supervisor_notes: notes
    });

    setIsSubmitting(false);

    if (response.success) {
      onSuccess?.();
      return true;
    } else {
      onError?.(response.error || 'Error al aprobar');
      return false;
    }
  }, [onSuccess, onError]);

  const rejectVisit = useCallback(async (assignmentId: number, notes?: string): Promise<boolean> => {
    setIsSubmitting(true);
    
    const response = await supervisorApi.reviewVisit(assignmentId, {
      approval: 'RECHAZADO',
      supervisor_notes: notes
    });

    setIsSubmitting(false);

    if (response.success) {
      onSuccess?.();
      return true;
    } else {
      onError?.(response.error || 'Error al rechazar');
      return false;
    }
  }, [onSuccess, onError]);

  const cancelVisit = useCallback(async (assignmentId: number, reason?: string): Promise<boolean> => {
    setIsSubmitting(true);
    
    const response = await supervisorApi.cancelVisit(assignmentId, { reason });

    setIsSubmitting(false);

    if (response.success) {
      onSuccess?.();
      return true;
    } else {
      onError?.(response.error || 'Error al cancelar');
      return false;
    }
  }, [onSuccess, onError]);

  return {
    isSubmitting,
    approveVisit,
    rejectVisit,
    cancelVisit,
  };
};
