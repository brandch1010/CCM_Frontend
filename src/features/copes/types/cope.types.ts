/**
 * Tipos del módulo COPEs - Frontend
 * Sincronizado con backend: 45 columnas del Excel CATALOGO_COPES.xlsx
 */

// ========================================
// ENTIDAD COMPLETA
// ========================================

export interface Cope {
  cope_id: number;
  
  // Columna 0: Concatenación
  llave_area_ct: string | null;
  
  // Columnas 1-7
  direccion: string | null;
  subdireccion: string | null;
  area: string;
  div_red_nacional: string | null;
  ciudad: string | null;
  estado: string | null;
  centro_trabajo: string;
  
  // Columnas 8-12
  siglas_ct: string | null;
  siglas_pis: string | null;
  lib: string | null;
  ct_pis: string | null;
  nombre_ct: string;
  
  // Columnas 13-18 (COPES PIC)
  division_pic: string | null;
  area_pic: string | null;
  llave_pic: string | null;
  implementacion: string | null;
  asignacion: number | null;
  direccion_red_nacional: string | null;
  
  // Columnas 19-27 (REP_LIQUIDACION)
  area_rep_liquidacion: string | null;
  direcc_div: string | null;
  nom_division: string | null;
  nom_area: string | null;
  ciudad_tmx: string | null;
  almacen: string | null;
  afectados: string | null;
  almacen_cambios: string | null;
  crecimiento: number | null;
  
  // Columnas 28-32 (ROSALBA)
  ct_telmex_rosalba: string;
  area_rosalba: string | null;
  ciudad_rosalba: string | null;
  ciudad_45_rosalba: string | null;
  orden_45: number | null;
  
  // Columna 33: TRABAJA CON PERSONAL - Es STRING (77 valores únicos)
  trabaja_personal_propio: string | null;
  
  // Columna 34
  observaciones: string | null;
  
  // Columnas 35-39
  nom_division_2: string | null;
  implementacion_2: string | null;
  ponderado_carso: number | null;
  ponderado_pc: number | null;
  ont_modem: boolean;
  
  // Columnas 40-44
  area_tac: string | null;
  nom_ct_tac: string | null;
  nom_area_2: string | null;
  nombre_ct_2: string | null;
  enrutamiento_vigente: string | null;
  
  // Control
  is_active: boolean;
  created_by: number;
  created_at: string;
  updated_at: string;
}

// Response simplificado para listados
export interface CopeResponse {
  cope_id: number;
  ct_telmex_rosalba: string;
  centro_trabajo: string;
  nombre_ct: string;
  siglas_ct: string | null;
  area: string;
  ciudad: string | null;
  estado: string | null;
  nom_division: string | null;
  division_pic: string | null;
  direccion: string | null;
  implementacion: string | null;
  implementacion_2: string | null;
  ponderado_carso: number | null;
  ponderado_pc: number | null;
  ont_modem: boolean;
  trabaja_personal_propio: string | null;
  observaciones: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// ========================================
// DTOs
// ========================================

export interface CreateCopeDTO {
  // Requeridos
  area: string;
  centro_trabajo: string;
  nombre_ct: string;
  ct_telmex_rosalba: string;
  
  // Opcionales
  llave_area_ct?: string;
  direccion?: string;
  subdireccion?: string;
  div_red_nacional?: string;
  ciudad?: string;
  estado?: string;
  siglas_ct?: string;
  siglas_pis?: string;
  lib?: string;
  ct_pis?: string;
  division_pic?: string;
  area_pic?: string;
  llave_pic?: string;
  implementacion?: string;
  asignacion?: number;
  direccion_red_nacional?: string;
  area_rep_liquidacion?: string;
  direcc_div?: string;
  nom_division?: string;
  nom_area?: string;
  ciudad_tmx?: string;
  almacen?: string;
  afectados?: string;
  almacen_cambios?: string;
  crecimiento?: number;
  area_rosalba?: string;
  ciudad_rosalba?: string;
  ciudad_45_rosalba?: string;
  orden_45?: number;
  trabaja_personal_propio?: string;
  observaciones?: string;
  nom_division_2?: string;
  implementacion_2?: string;
  ponderado_carso?: number;
  ponderado_pc?: number;
  ont_modem?: boolean;
  area_tac?: string;
  nom_ct_tac?: string;
  nom_area_2?: string;
  nombre_ct_2?: string;
  enrutamiento_vigente?: string;
}

export interface UpdateCopeDTO extends Partial<CreateCopeDTO> {
  is_active?: boolean;
}

// ========================================
// FILTROS
// ========================================

export interface CopeFilters {
  is_active?: boolean;
  search?: string;
  ciudad?: string;
  estado?: string;
  area?: string;
  nom_division?: string;
  division_pic?: string;
  direccion?: string;
  almacen?: string;
}

// ========================================
// UPLOAD
// ========================================

export interface CopeUploadBatch {
  batch_id: string;
  filename: string;
  uploaded_by: number;
  status: 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'PARTIAL';
  total_records: number;
  successful_records: number;
  failed_records: number;
  duplicate_records: number;
  processing_time_ms: number | null;
  error_message: string | null;
  created_at: string;
  completed_at: string | null;
}

export interface CopeUploadResult {
  batch_id: string;
  filename: string;
  total_records: number;
  successful_records: number;
  failed_records: number;
  duplicate_records: number;
  processing_time_ms: number;
  errors: CopeUploadError[];
}

export interface CopeUploadError {
  row: number;
  errors: string[];
  data?: Partial<CreateCopeDTO>;
}

// ========================================
// CATÁLOGOS
// ========================================

export interface CopeCatalogs {
  direcciones: string[];
  subdirecciones: string[];
  divisiones: string[];
  areas: string[];
  estados: string[];
  ciudades: string[];
  division_pic: string[];
  almacenes: string[];
  implementaciones: string[];
  implementaciones_2: string[];
}

export interface CopeStats {
  total: number;
  activos: number;
  inactivos: number;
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
