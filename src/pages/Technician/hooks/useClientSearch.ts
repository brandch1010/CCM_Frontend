import { useState, useEffect, useCallback, useRef } from 'react';
import { visitApi } from '../../../features/visits/api/visitApi';
import type { AvailableClient, DistrictOption, AvailableClientsFilters } from '../../../features/visits/types/visit.types';

interface UseClientSearchReturn {
  clients: AvailableClient[];
  districts: DistrictOption[];
  loading: boolean;
  loadingDistricts: boolean;
  error: string;
  filters: AvailableClientsFilters;
  setFilters: (filters: AvailableClientsFilters) => void;
  updateFilter: <K extends keyof AvailableClientsFilters>(key: K, value: AvailableClientsFilters[K]) => void;
  setError: (error: string) => void;
  searchClients: () => Promise<void>;
  refreshResults: () => Promise<void>;
}

/**
 * Hook para búsqueda de clientes
 * ACTUALIZADO: Soporta búsqueda por teléfono
 */
export const useClientSearch = (): UseClientSearchReturn => {
  const [clients, setClients] = useState<AvailableClient[]>([]);
  const [districts, setDistricts] = useState<DistrictOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingDistricts, setLoadingDistricts] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFiltersState] = useState<AvailableClientsFilters>({});
  
  const filtersRef = useRef(filters);
  filtersRef.current = filters;

  /** Carga distritos al montar */
  useEffect(() => {
    const loadDistricts = async () => {
      setLoadingDistricts(true);
      const response = await visitApi.getDistricts();
      if (response.success) {
        setDistricts(response.data || []);
      }
      setLoadingDistricts(false);
    };
    loadDistricts();
  }, []);

  /** Búsqueda manual de clientes */
  const searchClients = useCallback(async () => {
    const currentFilters = filtersRef.current;
    
    // Permitir búsqueda por distrito, teléfono o texto
    const hasValidFilter = 
      currentFilters.distrito || 
      (currentFilters.phone && currentFilters.phone.length >= 7) ||
      currentFilters.search;

    if (!hasValidFilter) {
      setClients([]);
      return;
    }

    setLoading(true);
    setError('');

    const response = await visitApi.getAvailableClients(currentFilters);

    if (response.success) {
      setClients(response.data || []);
    } else {
      setError(response.error || 'Error al buscar clientes');
      setClients([]);
    }

    setLoading(false);
  }, []);

  /** Refresca resultados sin cambiar loading visible (para polling) */
  const refreshResults = useCallback(async () => {
    const currentFilters = filtersRef.current;
    
    const hasValidFilter = 
      currentFilters.distrito || 
      (currentFilters.phone && currentFilters.phone.length >= 7) ||
      currentFilters.search;

    if (!hasValidFilter) {
      return;
    }

    const response = await visitApi.getAvailableClients(currentFilters);

    if (response.success) {
      setClients(response.data || []);
    }
  }, []);

  /** Actualizar filtros sin perder estado */
  const setFilters = useCallback((newFilters: AvailableClientsFilters) => {
    setFiltersState(newFilters);
  }, []);

  /** Actualizar un solo filtro */
  const updateFilter = useCallback(<K extends keyof AvailableClientsFilters>(
    key: K,
    value: AvailableClientsFilters[K]
  ) => {
    setFiltersState((prev) => ({ ...prev, [key]: value }));
  }, []);

  /** Buscar automáticamente cuando cambia el distrito */
  useEffect(() => {
    if (filters.distrito) {
      searchClients();
    }
  }, [filters.distrito, searchClients]);

  return {
    clients,
    districts,
    loading,
    loadingDistricts,
    error,
    filters,
    setFilters,
    updateFilter,
    setError,
    searchClients,
    refreshResults,
  };
};
