/**
 * Tipos del módulo Dashboard
 * Basado en la tabla: order_assignments (registros con supervisor_approval = 'APROBADO')
 */

import type { VisitStatus } from '../../visits/types/visit.types';

/** Métricas generales del dashboard */
export interface DashboardMetrics {
  totalApproved: number;
  totalToday: number;
  totalWeek: number;
  totalMonth: number;
  avgCompletionTime: number;
  successRate: number;
}

/** Distribución por estatus */
export interface StatusDistribution {
  status: VisitStatus;
  count: number;
  percentage: number;
}

/** Rendimiento por técnico */
export interface TechnicianPerformance {
  technician_id: number;
  employee_number: string;
  full_name: string;
  total_visits: number;
  migrated_count: number;
  success_rate: number;
  avg_completion_time: number;
}

/** Rendimiento por supervisor */
export interface SupervisorPerformance {
  supervisor_id: number;
  employee_number: string;
  full_name: string;
  total_approved: number;
  technicians_count: number;
  avg_approval_time: number;
}

/** Datos de tendencia temporal */
export interface TrendData {
  date: string;
  total: number;
  migrated: number;
  other_status: number;
}

/** Distribución por distrito */
export interface DistrictDistribution {
  distrito: string;
  total: number;
  migrated: number;
  percentage: number;
}

/** Distribución por COPE */
export interface CopeDistribution {
  cope: string;
  total: number;
  migrated: number;
}

/** Actividad reciente */
export interface RecentActivity {
  assignment_id: number;
  client_name: string;
  technician_name: string;
  status: VisitStatus;
  completed_at: string;
  distrito: string;
}

/** Top performers */
export interface TopPerformer {
  rank: number;
  technician_id: number;
  full_name: string;
  employee_number: string;
  total_migrated: number;
  success_rate: number;
}

/** Filtros del dashboard */
export interface DashboardFilters {
  startDate?: string;
  endDate?: string;
  distrito?: string;
  cope?: string;
  technicianId?: number;
  supervisorId?: number;
}

/** Respuesta completa del dashboard */
export interface DashboardData {
  metrics: DashboardMetrics;
  statusDistribution: StatusDistribution[];
  trendData: TrendData[];
  districtDistribution: DistrictDistribution[];
  copeDistribution: CopeDistribution[];
  technicianPerformance: TechnicianPerformance[];
  supervisorPerformance: SupervisorPerformance[];
  recentActivity: RecentActivity[];
  topPerformers: TopPerformer[];
}

/** Respuesta API estándar */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

/** Opciones para filtros */
export interface FilterOptions {
  districts: string[];
  copes: string[];
  technicians: { id: number; name: string; employee_number: string }[];
  supervisors: { id: number; name: string; employee_number: string }[];
}

/** Labels para estatus */
export const STATUS_LABELS: Record<VisitStatus, string> = {
  EN_PROCESO: 'En Proceso',
  NO_SE_LOCALIZA: 'No se localiza',
  BAJA: 'Baja',
  CON_CITA: 'Con cita',
  GESTIONAR_ACCESO: 'Gestionar acceso',
  MIGRADO: 'Migrado',
  NO_DESEA_MIGRACION: 'No desea migración',
  PENDIENTE: 'Pendiente',
  PERTENECE_OTRO_DISTRITO: 'Pertenece otro distrito',
  POSTERIA_CANALIZACION: 'Postería/Canalización',
  REQUIERE_NORMA_24: 'Requiere Norma 24',
  REQUIERE_PON: 'Requiere PON',
  TERMINALES_SATURADAS: 'Terminales saturadas',
  ZONA_SIN_RED: 'Zona sin red',
};

/** Colores por estatus para gráficas */
export const STATUS_COLORS: Record<VisitStatus, string> = {
  MIGRADO: '#10b981',
  EN_PROCESO: '#3b82f6',
  CON_CITA: '#8b5cf6',
  NO_SE_LOCALIZA: '#f59e0b',
  BAJA: '#ef4444',
  GESTIONAR_ACCESO: '#06b6d4',
  NO_DESEA_MIGRACION: '#f97316',
  PENDIENTE: '#6b7280',
  PERTENECE_OTRO_DISTRITO: '#ec4899',
  POSTERIA_CANALIZACION: '#84cc16',
  REQUIERE_NORMA_24: '#a855f7',
  REQUIERE_PON: '#14b8a6',
  TERMINALES_SATURADAS: '#dc2626',
  ZONA_SIN_RED: '#78716c',
};
