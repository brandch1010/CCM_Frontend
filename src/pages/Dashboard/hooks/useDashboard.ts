/**
 * Hook para gestionar datos del Dashboard
 */
import { useState, useEffect, useCallback } from 'react';
import { dashboardApi } from '../../../features/dashboard/api/dashboardApi';
import type {
  DashboardData,
  DashboardFilters,
  FilterOptions,
} from '../../../features/dashboard/types/dashboard.types';

interface UseDashboardReturn {
  data: DashboardData | null;
  filterOptions: FilterOptions | null;
  loading: boolean;
  error: string;
  filters: DashboardFilters;
  setFilters: (filters: DashboardFilters) => void;
  refresh: () => Promise<void>;
}

const defaultData: DashboardData = {
  metrics: {
    totalApproved: 0,
    totalToday: 0,
    totalWeek: 0,
    totalMonth: 0,
    avgCompletionTime: 0,
    successRate: 0,
  },
  statusDistribution: [],
  trendData: [],
  districtDistribution: [],
  copeDistribution: [],
  technicianPerformance: [],
  supervisorPerformance: [],
  recentActivity: [],
  topPerformers: [],
};

export const useDashboard = (): UseDashboardReturn => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [filterOptions, setFilterOptions] = useState<FilterOptions | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState<DashboardFilters>({});

  const loadFilterOptions = useCallback(async () => {
    const response = await dashboardApi.getFilterOptions();
    if (response.success && response.data) {
      setFilterOptions(response.data);
    }
  }, []);

  const loadDashboardData = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const response = await dashboardApi.getDashboardData(filters);

      if (response.success && response.data) {
        setData(response.data);
      } else {
        setError(response.error || 'Error al cargar datos');
        setData(defaultData);
      }
    } catch {
      setError('Error de conexión con el servidor');
      setData(defaultData);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const refresh = useCallback(async () => {
    await loadDashboardData();
  }, [loadDashboardData]);

  useEffect(() => {
    loadFilterOptions();
  }, [loadFilterOptions]);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  return {
    data,
    filterOptions,
    loading,
    error,
    filters,
    setFilters,
    refresh,
  };
};
