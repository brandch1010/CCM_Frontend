export const USER_ROLES = {
  SUPER_ADMIN: 'SUPER_ADMIN',
  ADMIN: 'ADMIN',
  SUPERVISOR: 'SUPERVISOR',
  TECNICO: 'TECNICO',
} as const;

export const ROLE_LABELS: Record<string, string> = {
  SUPER_ADMIN: 'Super Administrador',
  ADMIN: 'Administrador',
  SUPERVISOR: 'Supervisor',
  TECNICO: 'Técnico',
};

export const USER_STATUS_LABELS = {
  true: 'Activo',
  false: 'Inactivo',
};

export const UPLOAD_STATUS_LABELS: Record<string, string> = {
  PROCESSING: 'Procesando',
  COMPLETED: 'Completado',
  FAILED: 'Fallido',
  PARTIAL: 'Parcial',
};