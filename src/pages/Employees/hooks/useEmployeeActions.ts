import { useState, useCallback } from 'react';
import { employeeApi } from '../../../features/employees/api/employeeApi';
import type { 
  CreateEmployeeDTO, 
  UpdateEmployeeDTO,
  GenerateCredentialsDTO,
  GenerateCredentialsResult,
  EmployeeUploadResult
} from '../../../features/employees/types/employee.types';

interface UseEmployeeActionsReturn {
  isSubmitting: boolean;
  createEmployee: (data: CreateEmployeeDTO) => Promise<boolean>;
  updateEmployee: (id: number, data: UpdateEmployeeDTO) => Promise<boolean>;
  deactivateEmployee: (id: number) => Promise<boolean>;
  uploadEmployees: (file: File, sheetName?: string) => Promise<EmployeeUploadResult | null>;
  generateCredentials: (criteria: GenerateCredentialsDTO) => Promise<GenerateCredentialsResult | null>;
}

export const useEmployeeActions = (
  onSuccess?: () => void,
  onError?: (error: string) => void
): UseEmployeeActionsReturn => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const createEmployee = useCallback(async (data: CreateEmployeeDTO): Promise<boolean> => {
    try {
      setIsSubmitting(true);
      const response = await employeeApi.create(data);
      if (response.success) {
        onSuccess?.();
        return true;
      } else {
        onError?.(response.error || 'Error al crear');
        return false;
      }
    } catch {
      onError?.('Error de conexión');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, [onSuccess, onError]);

  const updateEmployee = useCallback(async (id: number, data: UpdateEmployeeDTO): Promise<boolean> => {
    try {
      setIsSubmitting(true);
      const response = await employeeApi.update(id, data);
      if (response.success) {
        onSuccess?.();
        return true;
      } else {
        onError?.(response.error || 'Error al actualizar');
        return false;
      }
    } catch {
      onError?.('Error de conexión');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, [onSuccess, onError]);

  const deactivateEmployee = useCallback(async (id: number): Promise<boolean> => {
    try {
      setIsSubmitting(true);
      const response = await employeeApi.deactivate(id);
      if (response.success) {
        onSuccess?.();
        return true;
      } else {
        onError?.(response.error || 'Error al desactivar');
        return false;
      }
    } catch {
      onError?.('Error de conexión');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, [onSuccess, onError]);

  const uploadEmployees = useCallback(async (file: File, sheetName?: string): Promise<EmployeeUploadResult | null> => {
    try {
      setIsSubmitting(true);
      const response = await employeeApi.upload(file, sheetName);
      if (response.success && response.data) {
        onSuccess?.();
        return response.data;
      } else {
        onError?.(response.error || 'Error al cargar archivo');
        return null;
      }
    } catch {
      onError?.('Error de conexión');
      return null;
    } finally {
      setIsSubmitting(false);
    }
  }, [onSuccess, onError]);

  const generateCredentials = useCallback(async (criteria: GenerateCredentialsDTO): Promise<GenerateCredentialsResult | null> => {
    try {
      setIsSubmitting(true);
      const response = await employeeApi.generateCredentials(criteria);
      if (response.success && response.data) {
        onSuccess?.();
        return response.data;
      } else {
        onError?.(response.error || 'Error al generar credenciales');
        return null;
      }
    } catch {
      onError?.('Error de conexión');
      return null;
    } finally {
      setIsSubmitting(false);
    }
  }, [onSuccess, onError]);

  return {
    isSubmitting,
    createEmployee,
    updateEmployee,
    deactivateEmployee,
    uploadEmployees,
    generateCredentials
  };
};
