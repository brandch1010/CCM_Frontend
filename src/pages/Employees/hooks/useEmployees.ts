import { useState, useEffect, useCallback, useRef } from 'react';
import { employeeApi } from '../../../features/employees/api/employeeApi';
import type { 
  Employee, 
  EmployeeFilters, 
  EmployeeStats,
  PaginationInfo 
} from '../../../features/employees/types/employee.types';

interface UseEmployeesReturn {
  employees: Employee[];
  pagination: PaginationInfo | null;
  supervisors: Employee[];
  divisions: string[];
  areas: string[];
  stats: EmployeeStats | null;
  loading: boolean;
  error: string;
  filters: EmployeeFilters;
  setFilters: (filters: EmployeeFilters) => void;
  setError: (error: string) => void;
  setPage: (page: number) => void;
  loadEmployees: (page?: number) => Promise<void>;
  loadSupervisors: () => Promise<void>;
  loadDivisions: () => Promise<void>;
  loadAreas: (division?: string) => Promise<void>;
  loadStats: () => Promise<void>;
  refresh: () => Promise<void>;
}

const PAGE_SIZE = 50;

export const useEmployees = (): UseEmployeesReturn => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [pagination, setPagination] = useState<PaginationInfo | null>(null);
  const [supervisors, setSupervisors] = useState<Employee[]>([]);
  const [divisions, setDivisions] = useState<string[]>([]);
  const [areas, setAreas] = useState<string[]>([]);
  const [stats, setStats] = useState<EmployeeStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState<EmployeeFilters>({});
  const [currentPage, setCurrentPage] = useState(1);
  
  // Evitar llamadas duplicadas
  const loadingRef = useRef(false);
  const initialLoadDone = useRef(false);

  const loadEmployees = useCallback(async (page: number = currentPage) => {
    if (loadingRef.current) return;
    loadingRef.current = true;
    
    try {
      setLoading(true);
      setError('');
      
      const response = await employeeApi.getAll(filters, page, PAGE_SIZE);
      
      if (response.success && response.data) {
        setEmployees(response.data.data);
        setPagination(response.data.pagination);
        setCurrentPage(page);
      } else {
        setError(response.error || 'Error al cargar empleados');
      }
    } catch {
      setError('Error de conexión');
    } finally {
      setLoading(false);
      loadingRef.current = false;
    }
  }, [filters, currentPage]);

  const loadSupervisors = useCallback(async () => {
    const response = await employeeApi.getSupervisors();
    if (response.success && response.data) {
      setSupervisors(response.data);
    }
  }, []);

  const loadDivisions = useCallback(async () => {
    const response = await employeeApi.getDivisions();
    if (response.success && response.data) {
      setDivisions(response.data);
    }
  }, []);

  const loadAreas = useCallback(async (division?: string) => {
    const response = await employeeApi.getAreas(division);
    if (response.success && response.data) {
      setAreas(response.data);
    }
  }, []);

  const loadStats = useCallback(async () => {
    const response = await employeeApi.getStats();
    if (response.success && response.data) {
      setStats(response.data);
    }
  }, []);

  const setPage = useCallback((page: number) => {
    setCurrentPage(page);
    loadEmployees(page);
  }, [loadEmployees]);

  const refresh = useCallback(async () => {
    await Promise.all([loadEmployees(1), loadStats()]);
  }, [loadEmployees, loadStats]);

  // Cargar empleados cuando cambien los filtros
  useEffect(() => {
    const timer = setTimeout(() => {
      loadEmployees(1); // Reset a página 1 cuando cambian filtros
    }, 300); // Debounce de 300ms para búsquedas
    
    return () => clearTimeout(timer);
  }, [filters]);

  // Carga inicial de datos auxiliares (solo una vez)
  useEffect(() => {
    if (!initialLoadDone.current) {
      initialLoadDone.current = true;
      loadStats();
      loadSupervisors();
      loadDivisions();
    }
  }, []);

  return {
    employees,
    pagination,
    supervisors,
    divisions,
    areas,
    stats,
    loading,
    error,
    filters,
    setFilters,
    setError,
    setPage,
    loadEmployees,
    loadSupervisors,
    loadDivisions,
    loadAreas,
    loadStats,
    refresh
  };
};
