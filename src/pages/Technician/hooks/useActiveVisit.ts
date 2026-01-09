import { useState, useEffect, useCallback } from 'react';
import { visitApi } from '../../../features/visits/api/visitApi';
import type { ActiveVisit, CompleteVisitDTO, VisitStatus, PhotoEvidence } from '../../../features/visits/types/visit.types';

interface UseActiveVisitReturn {
  activeVisit: ActiveVisit | null;
  loading: boolean;
  assigning: boolean;
  completing: boolean;
  error: string;
  successMessage: string;
  setError: (error: string) => void;
  setSuccessMessage: (msg: string) => void;
  checkActiveVisit: () => Promise<void>;
  assignVisit: (clientId: number) => Promise<boolean>;
  completeVisit: (
    status: VisitStatus,
    notes?: string,
    arrivalEvidence?: PhotoEvidence,
    preinstallEvidence?: PhotoEvidence
  ) => Promise<boolean>;
}

/**
 * Hook para gestionar visita activa
 * ACTUALIZADO: Soporta envío de evidencias fotográficas
 */
export const useActiveVisit = (
  onAssigned?: () => void,
  onCompleted?: () => void
): UseActiveVisitReturn => {
  const [activeVisit, setActiveVisit] = useState<ActiveVisit | null>(null);
  const [loading, setLoading] = useState(true);
  const [assigning, setAssigning] = useState(false);
  const [completing, setCompleting] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  /** Verifica si hay visita activa al montar */
  const checkActiveVisit = useCallback(async () => {
    setLoading(true);
    const response = await visitApi.getMyActiveVisit();

    if (response.success) {
      setActiveVisit(response.data || null);
    } else {
      setError(response.error || 'Error al verificar visita activa');
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    checkActiveVisit();
  }, [checkActiveVisit]);

  /** Asigna una visita */
  const assignVisit = useCallback(async (clientId: number): Promise<boolean> => {
    setAssigning(true);
    setError('');

    const response = await visitApi.assignVisit(clientId);

    if (response.success && response.data) {
      setActiveVisit(response.data);
      setSuccessMessage('¡Visita asignada correctamente!');
      onAssigned?.();
      setAssigning(false);
      return true;
    } else {
      setError(response.error || 'Error al asignar visita');
      setAssigning(false);
      return false;
    }
  }, [onAssigned]);

  /** Completa la visita activa con evidencias */
  const completeVisit = useCallback(async (
    status: VisitStatus,
    notes?: string,
    arrivalEvidence?: PhotoEvidence,
    preinstallEvidence?: PhotoEvidence
  ): Promise<boolean> => {
    if (!activeVisit) return false;

    // Validar que tenemos evidencia de llegada
    if (!arrivalEvidence) {
      setError('La foto de llegada es obligatoria');
      return false;
    }

    setCompleting(true);
    setError('');

    const data: CompleteVisitDTO = {
      status,
      technician_notes: notes,
      arrivalEvidence,
      preinstallEvidence
    };

    const response = await visitApi.completeVisit(activeVisit.assignment_id, data);

    if (response.success) {
      setActiveVisit(null);
      setSuccessMessage('¡Visita completada exitosamente!');
      onCompleted?.();
      setCompleting(false);
      return true;
    } else {
      setError(response.error || 'Error al completar visita');
      setCompleting(false);
      return false;
    }
  }, [activeVisit, onCompleted]);

  return {
    activeVisit,
    loading,
    assigning,
    completing,
    error,
    successMessage,
    setError,
    setSuccessMessage,
    checkActiveVisit,
    assignVisit,
    completeVisit,
  };
};
