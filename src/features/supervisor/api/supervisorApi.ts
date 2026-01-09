/**
 * API Client para el módulo Supervisor
 */
import api from '../../../api/axios';
import type {
  TechnicianStatus,
  VisitForApproval,
  SupervisorDashboard,
  ReviewVisitDTO,
  CancelVisitDTO,
  ApiResponse
} from '../types/supervisor.types';

export const supervisorApi = {
  /**
   * GET /api/visits/supervisor/dashboard
   */
  getDashboard: async (): Promise<ApiResponse<SupervisorDashboard>> => {
    try {
      const response = await api.get('/visits/supervisor/dashboard');
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.error || 'Error al obtener dashboard',
      };
    }
  },

  /**
   * GET /api/visits/supervisor/technicians
   */
  getTechnicians: async (): Promise<ApiResponse<TechnicianStatus[]>> => {
    try {
      const response = await api.get('/visits/supervisor/technicians');
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.error || 'Error al obtener técnicos',
      };
    }
  },

  /**
   * GET /api/visits/supervisor/pending-approvals
   */
  getPendingApprovals: async (): Promise<ApiResponse<VisitForApproval[]>> => {
    try {
      const response = await api.get('/visits/supervisor/pending-approvals');
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.error || 'Error al obtener pendientes',
      };
    }
  },

  /**
   * PUT /api/visits/supervisor/:assignmentId/review
   */
  reviewVisit: async (assignmentId: number, data: ReviewVisitDTO): Promise<ApiResponse<null>> => {
    try {
      const response = await api.put(`/visits/supervisor/${assignmentId}/review`, data);
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.error || 'Error al revisar visita',
      };
    }
  },

  /**
   * DELETE /api/visits/supervisor/:assignmentId/cancel
   */
  cancelVisit: async (assignmentId: number, data?: CancelVisitDTO): Promise<ApiResponse<null>> => {
    try {
      const response = await api.delete(`/visits/supervisor/${assignmentId}/cancel`, { data });
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.error || 'Error al cancelar visita',
      };
    }
  },
};
