import { useState, useEffect, useCallback } from 'react';
import { copeApi } from '../../../features/copes/api/copeApi';
import type { CopeResponse, CopeFilters, CopeCatalogs, CopeStats } from '../../../features/copes/types/cope.types';

export const useCopes = () => {
  const [copes, setCopes] = useState<CopeResponse[]>([]);
  const [selectedCope, setSelectedCope] = useState<CopeResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState<CopeFilters>({});
  const [catalogs, setCatalogs] = useState<CopeCatalogs | null>(null);
  const [stats, setStats] = useState<CopeStats | null>(null);

  const loadCopes = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const response = await copeApi.getAll(filters);
      if (response.success) {
        setCopes(response.data || []);
      } else {
        setError(response.error || 'Error al cargar COPEs');
      }
    } catch {
      setError('Error de conexión');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const loadCatalogs = useCallback(async () => {
    const response = await copeApi.getCatalogs();
    if (response.success) setCatalogs(response.data || null);
  }, []);

  const loadStats = useCallback(async () => {
    const response = await copeApi.getStats();
    if (response.success) setStats(response.data || null);
  }, []);

  const refresh = useCallback(async () => {
    await Promise.all([loadCopes(), loadStats()]);
  }, [loadCopes, loadStats]);

  useEffect(() => { loadCopes(); }, [filters]);
  useEffect(() => { loadCatalogs(); loadStats(); }, []);

  return {
    copes, selectedCope, loading, error, filters, catalogs, stats,
    setSelectedCope, setError, setFilters,
    loadCopes, loadCatalogs, loadStats, refresh,
  };
};
