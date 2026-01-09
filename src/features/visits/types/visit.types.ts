/**
 * Tipos del módulo de Visitas
 * ACTUALIZADO: Con soporte para evidencias y múltiples teléfonos
 */

export type VisitStatus =
  | 'EN_PROCESO'
  | 'NO_SE_LOCALIZA'
  | 'BAJA'
  | 'CON_CITA'
  | 'GESTIONAR_ACCESO'
  | 'MIGRADO'
  | 'NO_DESEA_MIGRACION'
  | 'PENDIENTE'
  | 'PERTENECE_OTRO_DISTRITO'
  | 'POSTERIA_CANALIZACION'
  | 'REQUIERE_NORMA_24'
  | 'REQUIERE_PON'
  | 'TERMINALES_SATURADAS'
  | 'ZONA_SIN_RED';

export type SupervisorApproval = 'PENDIENTE' | 'APROBADO' | 'RECHAZADO';

// ========================================
// TELÉFONOS
// ========================================

export interface ClientPhone {
  type: 'PRINCIPAL' | 'CONTACTO' | 'CELULAR' | 'CELULAR_2';
  number: string;
  label: string;
}

// ========================================
// GEOLOCALIZACIÓN Y EVIDENCIA
// ========================================

export interface GeoLocation {
  latitude: number;
  longitude: number;
  accuracy: number | null;
  timestamp: string;
}

export interface PhotoEvidence {
  photoBase64: string;
  mimeType: 'image/jpeg' | 'image/png';
  location: GeoLocation;
  deviceInfo?: string;
}

// ========================================
// ENTIDADES
// ========================================

export interface AvailableClient {
  client_id: number;
  cuenta: string | null;
  nombre: string;
  direccion: string;
  colonia: string | null;
  distrito: string;
  ciudad: string | null;
  phones: ClientPhone[];
  cope: string | null;
  is_assigned: boolean;
  assigned_to?: string;
}

export interface ActiveVisit {
  assignment_id: number;
  client: {
    client_id: number;
    cuenta: string | null;
    nombre: string;
    direccion: string;
    colonia: string | null;
    distrito: string;
    ciudad: string | null;
    phones: ClientPhone[];
    cope: string | null;
    coordenadas: string | null;
  };
  assigned_at: string;
  status: VisitStatus;
  arrival_registered: boolean;
  arrival_location: GeoLocation | null;
}

export interface VisitHistory {
  assignment_id: number;
  client_name: string;
  client_address: string;
  distrito: string;
  status: VisitStatus;
  technician_notes: string | null;
  assigned_at: string;
  completed_at: string | null;
  supervisor_approval: SupervisorApproval;
  has_arrival_evidence: boolean;
  has_preinstall_evidence: boolean;
}

export interface DistrictOption {
  distrito: string;
  count: number;
}

// ========================================
// DTOs
// ========================================

export interface CompleteVisitDTO {
  status: VisitStatus;
  technician_notes?: string;
  arrivalEvidence: PhotoEvidence;
  preinstallEvidence?: PhotoEvidence;
}

export interface AvailableClientsFilters {
  distrito?: string;
  phone?: string;
  search?: string;
  limit?: number;
  offset?: number;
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

// ========================================
// CONSTANTES
// ========================================

export const VISIT_STATUS_OPTIONS: { value: VisitStatus; label: string }[] = [
  { value: 'NO_SE_LOCALIZA', label: 'No se localiza' },
  { value: 'BAJA', label: 'Baja' },
  { value: 'CON_CITA', label: 'Con cita' },
  { value: 'GESTIONAR_ACCESO', label: 'Gestionar acceso' },
  { value: 'MIGRADO', label: 'Migrado' },
  { value: 'NO_DESEA_MIGRACION', label: 'No desea migración' },
  { value: 'PENDIENTE', label: 'Pendiente' },
  { value: 'PERTENECE_OTRO_DISTRITO', label: 'Pertenece a otro distrito' },
  { value: 'POSTERIA_CANALIZACION', label: 'Postería o canalización' },
  { value: 'REQUIERE_NORMA_24', label: 'Requiere norma 24' },
  { value: 'REQUIERE_PON', label: 'Requiere PON' },
  { value: 'TERMINALES_SATURADAS', label: 'Terminales saturadas' },
  { value: 'ZONA_SIN_RED', label: 'Zona sin red' },
];

export const EVIDENCE_CONSTRAINTS = {
  MAX_FILE_SIZE: 5 * 1024 * 1024,
  ALLOWED_MIME_TYPES: ['image/jpeg', 'image/png'] as const,
  MIN_ACCURACY_METERS: 100,
  MAX_PHOTO_AGE_SECONDS: 300
} as const;
