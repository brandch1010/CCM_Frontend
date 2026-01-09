/**
 * Tipos del módulo Upload de Clientes
 * Sincronizado con: backend/modules/clients/client.types.ts
 * 
 * @module features/upload/types/upload.types
 */

export type BatchStatus = 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'PARTIAL';

/**
 * Batch de carga - representa una importación de archivo
 * Viene de: GET /api/clients/batches
 */
export interface UploadBatch {
  batch_id: string;
  filename: string;
  uploaded_by: number;
  status: BatchStatus;
  total_records: number;
  successful_records: number;
  failed_records: number;
  duplicate_records: number;
  processing_time_ms: number;
  error_message: string | null;
  created_at: string;
  completed_at: string | null;
  upload_date: string
}

/**
 * Resultado del procesamiento de archivo
 * Viene de: POST /api/clients/upload
 */
export interface FileProcessingResult {
  batch_id: string;
  filename: string;
  total_records: number;
  successful_records: number;
  failed_records: number;
  duplicate_records: number;
  processing_time_ms: number;
  errors: Array<{
    row: number;
    errors: string[];
  }>;
}

/**
 * Entrada de log para mostrar en la UI
 */
export interface LogEntry {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  timestamp: string;
}

/**
 * Resultado formateado para mostrar en ResultsSection
 * Se construye a partir de FileProcessingResult
 */
export interface UploadResult {
  batchId: string;
  filename: string;
  totalRecords: number;
  successful: number;
  failed: number;
  duplicates: number;
  processingTime: number;
  logs: LogEntry[];
  errors?: Array<{
    row: number;
    errors: string[];
  }>;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

export interface FileValidationResult extends ValidationResult {
  filename?: string;
  size?: number;
  extension?: string;
}