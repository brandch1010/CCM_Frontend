/**
 * API Client - Módulo COPEs
 */
import api from '../../../api/axios';
import type { 
  Cope,
  CopeResponse,
  CreateCopeDTO, 
  UpdateCopeDTO,
  CopeFilters,
  CopeUploadBatch,
  CopeUploadResult,
  CopeCatalogs,
  CopeStats,
  ApiResponse 
} from '../types/cope.types';

export const copeApi = {
  // CRUD
  getAll: async (filters: CopeFilters = {}): Promise<ApiResponse<CopeResponse[]>> => {
    try {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== '') params.append(key, String(value));
      });
      const response = await api.get(`/copes${params.toString() ? '?' + params : ''}`);
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Error al obtener COPEs' };
    }
  },

  getById: async (id: number): Promise<ApiResponse<Cope>> => {
    try {
      const response = await api.get(`/copes/${id}`);
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'COPE no encontrado' };
    }
  },

  create: async (data: CreateCopeDTO): Promise<ApiResponse<CopeResponse>> => {
    try {
      const response = await api.post('/copes', data);
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Error al crear COPE' };
    }
  },

  update: async (id: number, data: UpdateCopeDTO): Promise<ApiResponse<CopeResponse>> => {
    try {
      const response = await api.put(`/copes/${id}`, data);
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Error al actualizar' };
    }
  },

  deactivate: async (id: number): Promise<ApiResponse<null>> => {
    try {
      const response = await api.post(`/copes/${id}/deactivate`);
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Error al desactivar' };
    }
  },

  activate: async (id: number): Promise<ApiResponse<null>> => {
    try {
      const response = await api.post(`/copes/${id}/activate`);
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Error al activar' };
    }
  },

  delete: async (id: number): Promise<ApiResponse<null>> => {
    try {
      const response = await api.delete(`/copes/${id}`);
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Error al eliminar' };
    }
  },

  // Upload
  upload: async (file: File): Promise<ApiResponse<CopeUploadResult>> => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      const response = await api.post('/copes/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Error al subir archivo' };
    }
  },

  getBatches: async (limit = 50): Promise<ApiResponse<CopeUploadBatch[]>> => {
    try {
      const response = await api.get(`/copes/batches?limit=${limit}`);
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Error al obtener historial' };
    }
  },

  downloadTemplate: async (): Promise<Blob> => {
    const response = await api.get('/copes/template', { responseType: 'blob' });
    return response.data;
  },

  // Catálogos
  getCatalogs: async (): Promise<ApiResponse<CopeCatalogs>> => {
    try {
      const response = await api.get('/copes/catalogs');
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Error al obtener catálogos' };
    }
  },

  getStats: async (): Promise<ApiResponse<CopeStats>> => {
    try {
      const response = await api.get('/copes/stats');
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Error al obtener estadísticas' };
    }
  },
};
