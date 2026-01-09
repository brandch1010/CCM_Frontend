/**
 * API Client para el módulo Employees - Optimizado
 */
import api from '../../../api/axios';
import type { 
  Employee, 
  CreateEmployeeDTO, 
  UpdateEmployeeDTO,
  EmployeeFilters,
  EmployeeStats,
  UploadPreviewResponse,
  EmployeeUploadResult,
  GenerateCredentialsDTO,
  GenerateCredentialsResult,
  ApiResponse,
  PaginatedResponse
} from '../types/employee.types';

export const employeeApi = {
  /**
   * GET /api/employees - Paginado
   */
  getAll: async (
    filters: EmployeeFilters = {}, 
    page: number = 1, 
    limit: number = 50
  ): Promise<ApiResponse<PaginatedResponse<Employee>>> => {
    try {
      const params = new URLSearchParams();
      params.append('page', String(page));
      params.append('limit', String(limit));
      
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== '') {
          params.append(key, String(value));
        }
      });

      const response = await api.get(`/employees?${params.toString()}`);
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Error al obtener empleados' };
    }
  },

  /**
   * GET /api/employees/stats
   */
  getStats: async (): Promise<ApiResponse<EmployeeStats>> => {
    try {
      const response = await api.get('/employees/stats');
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Error al obtener estadísticas' };
    }
  },

  /**
   * GET /api/employees/supervisors
   */
  getSupervisors: async (): Promise<ApiResponse<Employee[]>> => {
    try {
      const response = await api.get('/employees/supervisors');
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Error al obtener supervisores' };
    }
  },

  /**
   * GET /api/employees/divisions
   */
  getDivisions: async (): Promise<ApiResponse<string[]>> => {
    try {
      const response = await api.get('/employees/divisions');
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Error al obtener divisiones' };
    }
  },

  /**
   * GET /api/employees/areas
   */
  getAreas: async (division?: string): Promise<ApiResponse<string[]>> => {
    try {
      const url = division ? `/employees/areas?division=${encodeURIComponent(division)}` : '/employees/areas';
      const response = await api.get(url);
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Error al obtener áreas' };
    }
  },

  /**
   * GET /api/employees/search - Búsqueda rápida
   */
  quickSearch: async (term: string, type?: 'TECNICO' | 'SUPERVISOR'): Promise<ApiResponse<Employee[]>> => {
    try {
      const params = new URLSearchParams({ q: term });
      if (type) params.append('type', type);
      const response = await api.get(`/employees/search?${params.toString()}`);
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Error en búsqueda' };
    }
  },

  /**
   * GET /api/employees/:id
   */
  getById: async (id: number): Promise<ApiResponse<Employee>> => {
    try {
      const response = await api.get(`/employees/${id}`);
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Empleado no encontrado' };
    }
  },

  /**
   * GET /api/employees/:id/technicians - Paginado
   */
  getTechnicians: async (
    supervisorId: number, 
    page: number = 1, 
    limit: number = 50
  ): Promise<ApiResponse<PaginatedResponse<Employee>>> => {
    try {
      const response = await api.get(`/employees/${supervisorId}/technicians?page=${page}&limit=${limit}`);
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Error al obtener técnicos' };
    }
  },

  /**
   * POST /api/employees
   */
  create: async (data: CreateEmployeeDTO): Promise<ApiResponse<Employee>> => {
    try {
      const response = await api.post('/employees', data);
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Error al crear empleado' };
    }
  },

  /**
   * PUT /api/employees/:id
   */
  update: async (id: number, data: UpdateEmployeeDTO): Promise<ApiResponse<Employee>> => {
    try {
      const response = await api.put(`/employees/${id}`, data);
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Error al actualizar' };
    }
  },

  /**
   * POST /api/employees/:id/deactivate
   */
  deactivate: async (id: number): Promise<ApiResponse<null>> => {
    try {
      const response = await api.post(`/employees/${id}/deactivate`);
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Error al desactivar' };
    }
  },

  /**
   * POST /api/employees/upload/preview
   */
  uploadPreview: async (file: File, sheetName?: string): Promise<ApiResponse<UploadPreviewResponse>> => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      const url = sheetName 
        ? `/employees/upload/preview?sheet_name=${encodeURIComponent(sheetName)}`
        : '/employees/upload/preview';
      const response = await api.post(url, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Error al previsualizar' };
    }
  },

  /**
   * POST /api/employees/upload
   */
  upload: async (file: File, sheetName?: string): Promise<ApiResponse<EmployeeUploadResult>> => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      const url = sheetName 
        ? `/employees/upload?sheet_name=${encodeURIComponent(sheetName)}`
        : '/employees/upload';
      const response = await api.post(url, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Error al cargar' };
    }
  },

  /**
   * POST /api/employees/generate-credentials
   */
  generateCredentials: async (criteria: GenerateCredentialsDTO): Promise<ApiResponse<GenerateCredentialsResult>> => {
    try {
      const response = await api.post('/employees/generate-credentials', criteria);
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Error al generar credenciales' };
    }
  },

  /**
   * POST /api/employees/generate-single-credential
   * Genera credencial individual con username personalizado (para supervisores sin expediente)
   */
  generateSingleCredential: async (data: { employee_id: number; custom_username: string }): Promise<ApiResponse<{ employee_id: number; full_name: string; username: string; password: string }>> => {
    try {
      const response = await api.post('/employees/generate-single-credential', data);
      return response.data;
    } catch (error: any) {
      return { success: false, error: error.response?.data?.error || 'Error al generar credencial' };
    }
  }
};