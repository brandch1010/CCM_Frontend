import { useState, useEffect, useCallback } from 'react';
import { supervisorApi } from '../../../features/supervisor/api/supervisorApi';
import type {
  SupervisorDashboard,
  TechnicianStatus,
  VisitForApproval
} from '../../../features/supervisor/types/supervisor.types';

interface UseSupervisorDataReturn {
  dashboard: SupervisorDashboard | null;
  technicians: TechnicianStatus[];
  pendingApprovals: VisitForApproval[];
  loading: boolean;
  error: string;
  setError: (error: string) => void;
  refreshDashboard: () => Promise<void>;
  refreshTechnicians: () => Promise<void>;
  refreshPending: () => Promise<void>;
  refreshAll: () => Promise<void>;
}

export const useSupervisorData = (): UseSupervisorDataReturn => {
  const [dashboard, setDashboard] = useState<SupervisorDashboard | null>(null);
  const [technicians, setTechnicians] = useState<TechnicianStatus[]>([]);
  const [pendingApprovals, setPendingApprovals] = useState<VisitForApproval[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refreshDashboard = useCallback(async () => {
    const response = await supervisorApi.getDashboard();
    if (response.success && response.data) {
      setDashboard(response.data);
    }
  }, []);

  const refreshTechnicians = useCallback(async () => {
    const response = await supervisorApi.getTechnicians();
    if (response.success && response.data) {
      setTechnicians(response.data);
    }
  }, []);

  const refreshPending = useCallback(async () => {
    const response = await supervisorApi.getPendingApprovals();
    if (response.success && response.data) {
      setPendingApprovals(response.data);
    }
  }, []);

  const refreshAll = useCallback(async () => {
    setLoading(true);
    setError('');
    
    try {
      await Promise.all([
        refreshDashboard(),
        refreshTechnicians(),
        refreshPending()
      ]);
    } catch {
      setError('Error al cargar datos');
    } finally {
      setLoading(false);
    }
  }, [refreshDashboard, refreshTechnicians, refreshPending]);

  useEffect(() => {
    refreshAll();
  }, []);

  return {
    dashboard,
    technicians,
    pendingApprovals,
    loading,
    error,
    setError,
    refreshDashboard,
    refreshTechnicians,
    refreshPending,
    refreshAll,
  };
};
