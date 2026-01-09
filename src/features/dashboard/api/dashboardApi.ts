/**
 * API Client para el módulo Dashboard
 * Conecta con: /api/dashboard
 */
import api from '../../../api/axios';
import type {
  DashboardData,
  DashboardMetrics,
  DashboardFilters,
  FilterOptions,
  TrendData,
  TechnicianPerformance,
  SupervisorPerformance,
  RecentActivity,
  ApiResponse,
} from '../types/dashboard.types';

export const dashboardApi = {
  /**
   * Obtiene todos los datos del dashboard
   */
  getDashboardData: async (filters: DashboardFilters = {}): Promise<ApiResponse<DashboardData>> => {
    try {
      const params = new URLSearchParams();
      if (filters.startDate) params.append('startDate', filters.startDate);
      if (filters.endDate) params.append('endDate', filters.endDate);
      if (filters.distrito) params.append('distrito', filters.distrito);
      if (filters.cope) params.append('cope', filters.cope);
      if (filters.technicianId) params.append('technicianId', String(filters.technicianId));
      if (filters.supervisorId) params.append('supervisorId', String(filters.supervisorId));

      const url = `/dashboard${params.toString() ? '?' + params.toString() : ''}`;
      const response = await api.get(url);
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.error || 'Error al obtener datos del dashboard',
      };
    }
  },

  /**
   * Obtiene solo las métricas principales
   */
  getMetrics: async (filters: DashboardFilters = {}): Promise<ApiResponse<DashboardMetrics>> => {
    try {
      const params = new URLSearchParams();
      if (filters.startDate) params.append('startDate', filters.startDate);
      if (filters.endDate) params.append('endDate', filters.endDate);

      const url = `/dashboard/metrics${params.toString() ? '?' + params.toString() : ''}`;
      const response = await api.get(url);
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.error || 'Error al obtener métricas',
      };
    }
  },

  /**
   * Obtiene datos de tendencia
   */
  getTrend: async (
    period: 'week' | 'month' | 'quarter' = 'month',
    filters: DashboardFilters = {}
  ): Promise<ApiResponse<TrendData[]>> => {
    try {
      const params = new URLSearchParams();
      params.append('period', period);
      if (filters.distrito) params.append('distrito', filters.distrito);
      if (filters.cope) params.append('cope', filters.cope);

      const response = await api.get(`/dashboard/trend?${params.toString()}`);
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.error || 'Error al obtener tendencia',
      };
    }
  },

  /**
   * Obtiene rendimiento de técnicos
   */
  getTechnicianPerformance: async (
    filters: DashboardFilters = {}
  ): Promise<ApiResponse<TechnicianPerformance[]>> => {
    try {
      const params = new URLSearchParams();
      if (filters.startDate) params.append('startDate', filters.startDate);
      if (filters.endDate) params.append('endDate', filters.endDate);
      if (filters.supervisorId) params.append('supervisorId', String(filters.supervisorId));

      const url = `/dashboard/technicians${params.toString() ? '?' + params.toString() : ''}`;
      const response = await api.get(url);
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.error || 'Error al obtener rendimiento de técnicos',
      };
    }
  },

  /**
   * Obtiene rendimiento de supervisores
   */
  getSupervisorPerformance: async (
    filters: DashboardFilters = {}
  ): Promise<ApiResponse<SupervisorPerformance[]>> => {
    try {
      const params = new URLSearchParams();
      if (filters.startDate) params.append('startDate', filters.startDate);
      if (filters.endDate) params.append('endDate', filters.endDate);

      const url = `/dashboard/supervisors${params.toString() ? '?' + params.toString() : ''}`;
      const response = await api.get(url);
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.error || 'Error al obtener rendimiento de supervisores',
      };
    }
  },

  /**
   * Obtiene actividad reciente
   */
  getRecentActivity: async (limit: number = 10): Promise<ApiResponse<RecentActivity[]>> => {
    try {
      const response = await api.get(`/dashboard/activity?limit=${limit}`);
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.error || 'Error al obtener actividad reciente',
      };
    }
  },

  /**
   * Obtiene opciones para filtros
   */
  getFilterOptions: async (): Promise<ApiResponse<FilterOptions>> => {
    try {
      const response = await api.get('/dashboard/filters');
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.error || 'Error al obtener opciones de filtros',
      };
    }
  },

  /**
   * Exporta datos del dashboard
   */
  exportData: async (format: 'excel' | 'csv', filters: DashboardFilters = {}): Promise<Blob | null> => {
    try {
      const params = new URLSearchParams();
      params.append('format', format);
      if (filters.startDate) params.append('startDate', filters.startDate);
      if (filters.endDate) params.append('endDate', filters.endDate);
      if (filters.distrito) params.append('distrito', filters.distrito);

      const response = await api.get(`/dashboard/export?${params.toString()}`, {
        responseType: 'blob',
      });
      return response.data;
    } catch {
      return null;
    }
  },
};
