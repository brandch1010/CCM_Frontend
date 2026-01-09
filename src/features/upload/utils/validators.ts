/**
 * Validadores para archivos de upload
 * Sincronizado con restricciones del backend
 * 
 * @module features/upload/utils/validators
 */

import type { ValidationResult } from '../types/upload.types';

// ========================================
// CONSTANTES (alineadas con backend)
// ========================================

/** Tamaño máximo de archivo: 100MB (igual que backend) */
const MAX_FILE_SIZE = 100 * 1024 * 10240;

/** Extensiones permitidas */
const ALLOWED_EXTENSIONS = ['.csv', '.txt'] as const;

/** Tipos MIME permitidos */
const ALLOWED_MIME_TYPES = [
  'text/csv',
  'text/plain',
  'application/vnd.ms-excel',
] as const;

// ========================================
// VALIDADORES
// ========================================

/**
 * Valida un archivo antes de subirlo
 * 
 * @param file - Archivo a validar
 * @returns Resultado de validación con mensaje de error si aplica
 * 
 * @example
 * const result = validateUploadFile(file);
 * if (!result.isValid) {
 *   console.error(result.error);
 * }
 */
export const validateUploadFile = (file: File): ValidationResult => {
  // Validar que existe el archivo
  if (!file) {
    return {
      isValid: false,
      error: 'No se proporcionó ningún archivo',
    };
  }

  // Validar extensión
  const extension = '.' + file.name.split('.').pop()?.toLowerCase();
  if (!ALLOWED_EXTENSIONS.includes(extension as typeof ALLOWED_EXTENSIONS[number])) {
    return {
      isValid: false,
      error: `Solo se permiten archivos ${ALLOWED_EXTENSIONS.join(' o ')}`,
    };
  }

  // Validar tamaño
  if (file.size > MAX_FILE_SIZE) {
    return {
      isValid: false,
      error: `El archivo excede el tamaño máximo de ${formatFileSize(MAX_FILE_SIZE)}`,
    };
  }

  // Validar que no esté vacío
  if (file.size === 0) {
    return {
      isValid: false,
      error: 'El archivo está vacío',
    };
  }

  return { isValid: true };
};

/**
 * Formatea el tamaño de archivo en formato legible
 * 
 * @param bytes - Tamaño en bytes
 * @returns Tamaño formateado (ej: "1.5 MB")
 * 
 * @example
 * formatFileSize(1048576); // "1 MB"
 * formatFileSize(1536000); // "1.46 MB"
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 B';

  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
};

/**
 * Obtiene la extensión de un archivo
 * 
 * @param filename - Nombre del archivo
 * @returns Extensión con punto (ej: ".csv")
 */
export const getFileExtension = (filename: string): string => {
  const parts = filename.split('.');
  return parts.length > 1 ? '.' + parts.pop()?.toLowerCase() : '';
};

/**
 * Verifica si un archivo tiene una extensión permitida
 * 
 * @param filename - Nombre del archivo
 * @returns true si la extensión es permitida
 */
export const isAllowedExtension = (filename: string): boolean => {
  const extension = getFileExtension(filename);
  return ALLOWED_EXTENSIONS.includes(extension as typeof ALLOWED_EXTENSIONS[number]);
};

/**
 * Constantes exportadas para uso en componentes
 */
export const UPLOAD_CONSTANTS = {
  MAX_FILE_SIZE,
  ALLOWED_EXTENSIONS,
  ALLOWED_MIME_TYPES,
  MAX_FILE_SIZE_FORMATTED: formatFileSize(MAX_FILE_SIZE),
} as const;
