/**
 * API Client para el módulo de Upload de Clientes
 * Conecta con: /api/clients/*
 * 
 * @module features/upload/api/uploadApi
 */
import api from '../../../api/axios';
import type { UploadBatch, FileProcessingResult, ApiResponse } from '../types/upload.types';

export const uploadApi = {
  /**
   * Sube un archivo CSV/TXT de clientes
   * POST /api/clients/upload
   * 
   * @param formData - FormData con el archivo (key: 'file')
   * @param onUploadProgress - Callback opcional para progreso de subida
   * @returns Resultado del procesamiento
   */
  uploadFile: async (
    formData: FormData,
    onUploadProgress?: (progress: number) => void
  ): Promise<ApiResponse<FileProcessingResult>> => {
    try {
      const response = await api.post('/clients/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          if (onUploadProgress && progressEvent.total) {
            const percentCompleted = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            onUploadProgress(percentCompleted);
          }
        },
      });
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.error || 'Error al subir archivo',
      };
    }
  },

  /**
   * Obtiene historial de cargas (batches)
   * GET /api/clients/batches
   * 
   * @param params - Parámetros opcionales de filtro
   * @returns Lista de batches
   */
  getBatches: async (params?: {
    limit?: number;
    onlyMine?: boolean;
  }): Promise<ApiResponse<UploadBatch[]>> => {
    try {
      const queryParams = new URLSearchParams();
      if (params?.limit) queryParams.append('limit', String(params.limit));
      if (params?.onlyMine) queryParams.append('onlyMine', 'true');

      const url = `/clients/batches${queryParams.toString() ? '?' + queryParams.toString() : ''}`;
      const response = await api.get(url);
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.error || 'Error al obtener historial',
      };
    }
  },

  /**
   * Obtiene detalle de un batch específico
   * GET /api/clients/batches/:id
   * 
   * @param batchId - ID del batch
   * @returns Detalle del batch
   */
  getBatchById: async (batchId: string): Promise<ApiResponse<UploadBatch>> => {
    try {
      const response = await api.get(`/clients/batches/${batchId}`);
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.error || 'Error al obtener batch',
      };
    }
  },

  /**
   * Obtiene los registros de un batch
   * GET /api/clients/batches/:id/records
   * 
   * @param batchId - ID del batch
   * @returns Batch con sus registros
   */
  getBatchRecords: async (batchId: string): Promise<ApiResponse<{
    batch: UploadBatch;
    records: any[];
    count: number;
  }>> => {
    try {
      const response = await api.get(`/clients/batches/${batchId}/records`);
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.error || 'Error al obtener registros',
      };
    }
  },
};
