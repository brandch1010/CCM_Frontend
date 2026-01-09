/**
 * API Client para el módulo de Visitas
 * ACTUALIZADO: Con soporte para evidencias y búsqueda por teléfono
 */
import api from '../../../api/axios';
import type {
  AvailableClient,
  ActiveVisit,
  VisitHistory,
  DistrictOption,
  CompleteVisitDTO,
  AvailableClientsFilters,
  ApiResponse
} from '../types/visit.types';

export const visitApi = {
  /**
   * Obtiene lista de distritos disponibles
   */
  getDistricts: async (): Promise<ApiResponse<DistrictOption[]>> => {
    try {
      const response = await api.get('/visits/filters/districts');
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.error || 'Error al obtener distritos',
      };
    }
  },

  /**
   * Obtiene clientes disponibles con filtros
   * ACTUALIZADO: Soporta filtro por teléfono
   */
  getAvailableClients: async (filters: AvailableClientsFilters = {}): Promise<ApiResponse<AvailableClient[]>> => {
    try {
      const params = new URLSearchParams();
      if (filters.distrito) params.append('distrito', filters.distrito);
      if (filters.phone) params.append('phone', filters.phone);
      if (filters.search) params.append('search', filters.search);
      if (filters.limit) params.append('limit', String(filters.limit));
      if (filters.offset) params.append('offset', String(filters.offset));

      const url = `/visits/available-clients${params.toString() ? '?' + params.toString() : ''}`;
      const response = await api.get(url);
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.error || 'Error al obtener clientes',
      };
    }
  },

  /**
   * Obtiene la visita activa del técnico
   */
  getMyActiveVisit: async (): Promise<ApiResponse<ActiveVisit | null>> => {
    try {
      const response = await api.get('/visits/my-active');
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.error || 'Error al obtener visita activa',
      };
    }
  },

  /**
   * Asigna un cliente al técnico
   */
  assignVisit: async (clientId: number): Promise<ApiResponse<ActiveVisit>> => {
    try {
      const response = await api.post(`/visits/assign/${clientId}`);
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.error || 'Error al asignar visita',
      };
    }
  },

  /**
   * Completa una visita con estatus y evidencias
   * ACTUALIZADO: Incluye evidencia fotográfica
   */
  completeVisit: async (assignmentId: number, data: CompleteVisitDTO): Promise<ApiResponse<any>> => {
    try {
      const response = await api.put(`/visits/${assignmentId}/complete`, data);
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.error || 'Error al completar visita',
      };
    }
  },

  /**
   * Obtiene historial de visitas del técnico
   */
  getMyHistory: async (date?: string): Promise<ApiResponse<VisitHistory[]>> => {
    try {
      const params = date ? `?date=${date}` : '';
      const response = await api.get(`/visits/my-history${params}`);
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.error || 'Error al obtener historial',
      };
    }
  },

  /**
   * Obtiene URL de evidencia
   */
  getEvidenceUrl: (evidenceId: number): string => {
    return `${api.defaults.baseURL}/visits/evidence/${evidenceId}`;
  },
};
