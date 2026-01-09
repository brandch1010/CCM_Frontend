/**
 * Tipos del módulo Employees - Frontend
 */

// ========================================
// PAGINACIÓN
// ========================================

export interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: PaginationInfo;
}

// ========================================
// ENUMS
// ========================================

export type EmployeeType = 'TECNICO' | 'SUPERVISOR';

// ========================================
// ENTIDAD
// ========================================

export interface Employee {
  employee_id: number;
  user_id: number | null;
  expediente_tac: string | null;
  employee_number: string | null;
  full_name: string;
  first_name: string | null;
  last_name_paterno: string | null;
  last_name_materno: string | null;
  phone: string | null;
  division: string | null;
  area: string | null;
  centro_trabajo: string | null;
  employee_type: EmployeeType;
  supervisor_id: number | null;
  supervisor_name: string | null;
  has_user_access: boolean;
  is_active: boolean;
  technicians_count?: number;
  created_at: string;
  updated_at: string;
}

// ========================================
// DTOs
// ========================================

export interface CreateEmployeeDTO {
  full_name: string;
  first_name?: string;
  last_name_paterno?: string;
  last_name_materno?: string;
  expediente_tac?: string;
  employee_number?: string;
  phone?: string;
  division?: string;
  area?: string;
  centro_trabajo?: string;
  employee_type?: EmployeeType;
  supervisor_id?: number;
}

export interface UpdateEmployeeDTO extends Partial<CreateEmployeeDTO> {
  is_active?: boolean;
}

// ========================================
// FILTROS
// ========================================

export interface EmployeeFilters {
  employee_type?: EmployeeType;
  supervisor_id?: number;
  division?: string;
  area?: string;
  has_user_access?: boolean;
  has_expediente?: boolean;
  is_active?: boolean;
  search?: string;
}

// ========================================
// UPLOAD
// ========================================

export interface UploadPreviewResponse {
  sheets_available: string[];
  sheet_used: string;
  total_rows: number;
  sample_rows: EmployeeUploadRow[];
  unique_supervisors: number;
  parse_errors: string[];
  file_stats: {
    total_in_file: number;
    unique_names: number;
    empty_names: number;
    duplicates_in_file: number;
    sample_duplicates: string[];
  };
}

export interface EmployeeUploadRow {
  full_name: string;
  first_name?: string;
  last_name_paterno?: string;
  last_name_materno?: string;
  expediente_tac?: string;
  employee_number?: string;
  phone?: string;
  division?: string;
  area?: string;
  centro_trabajo?: string;
  supervisor_name_raw?: string;
}

export interface EmployeeUploadResult {
  total_rows: number;
  technicians_created: number;
  supervisors_created: number;
  duplicates_skipped: number;
  errors: { row: number; full_name: string; errors: string[] }[];
  supervisors_extracted: string[];
  file_stats?: {
    total_in_file: number;
    duplicates_in_file: number;
    empty_names: number;
  };
}

// ========================================
// CREDENTIALS
// ========================================

export interface GenerateCredentialsDTO {
  employee_ids?: number[];
  supervisor_id?: number;
  division?: string;
  area?: string;
}

export interface CredentialEntry {
  employee_id: number;
  full_name: string;
  expediente_tac: string;
  username: string;
  password: string;
  supervisor_name: string | null;
}

export interface GenerateCredentialsResult {
  total_generated: number;
  credentials: CredentialEntry[];
  skipped_no_expediente: number;
  skipped_already_has_access: number;
}

// ========================================
// STATS
// ========================================

export interface EmployeeStats {
  total: number;
  technicians: number;
  supervisors: number;
  with_access: number;
  without_access: number;
  without_expediente: number;
}

// ========================================
// API RESPONSE
// ========================================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
