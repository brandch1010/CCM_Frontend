/**
 * Tipos del módulo Supervisor
 */

export type SupervisorApproval = 'PENDIENTE' | 'APROBADO' | 'RECHAZADO';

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

export interface TechnicianStatus {
  employee_id: number;
  full_name: string;
  phone: string | null;
  current_visit: {
    assignment_id: number;
    client_name: string;
    client_address: string;
    distrito: string;
    assigned_at: string;
  } | null;
  visits_today: number;
}

export interface VisitForApproval {
  assignment_id: number;
  technician_id: number;
  technician_name: string;
  client_name: string;
  client_address: string;
  distrito: string;
  status: VisitStatus;
  technician_notes: string | null;
  assigned_at: string;
  completed_at: string;
}

export interface SupervisorDashboard {
  total_technicians: number;
  technicians_active: number;
  technicians_available: number;
  pending_approvals: number;
  visits_today: number;
  visits_approved_today: number;
}

export interface ReviewVisitDTO {
  approval: 'APROBADO' | 'RECHAZADO';
  supervisor_notes?: string;
}

export interface CancelVisitDTO {
  reason?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

/** Etiquetas de estatus para mostrar en UI */
export const VISIT_STATUS_LABELS: Record<VisitStatus, string> = {
  EN_PROCESO: 'En proceso',
  NO_SE_LOCALIZA: 'No se localiza',
  BAJA: 'Baja',
  CON_CITA: 'Con cita',
  GESTIONAR_ACCESO: 'Gestionar acceso',
  MIGRADO: 'Migrado',
  NO_DESEA_MIGRACION: 'No desea migración',
  PENDIENTE: 'Pendiente',
  PERTENECE_OTRO_DISTRITO: 'Pertenece a otro distrito',
  POSTERIA_CANALIZACION: 'Postería o canalización',
  REQUIERE_NORMA_24: 'Requiere norma 24',
  REQUIERE_PON: 'Requiere PON',
  TERMINALES_SATURADAS: 'Terminales saturadas',
  ZONA_SIN_RED: 'Zona sin red',
};
