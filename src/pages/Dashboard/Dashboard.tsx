/**
 * Dashboard Principal - Panel de Control Operativo
 * Muestra métricas, gráficos y rendimiento basado en visitas aprobadas
 */
import { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Alert } from '../../components/ui';
import { useDashboard } from './hooks/useDashboard';
import { MetricsSection } from './sections/MetricsSection/MetricsSection';
import { ChartsSection } from './sections/ChartsSection/ChartsSection';
import { PerformanceSection } from './sections/PerformanceSection/PerformanceSection';
import { ActivitySection } from './sections/ActivitySection/ActivitySection';
import { FiltersSection } from './sections/FiltersSection/FiltersSection';
import { dashboardApi } from '../../features/dashboard/api/dashboardApi';

const DashboardPage = () => {
  const { user } = useAuth();
  const { data, filterOptions, loading, error, filters, setFilters, refresh } = useDashboard();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'Buenos días';
    if (hour < 18) return 'Buenas tardes';
    return 'Buenas noches';
  };

  const handleExport = async () => {
    const blob = await dashboardApi.exportData('excel', filters);
    if (blob) {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `dashboard-${new Date().toISOString().split('T')[0]}.xlsx`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 z-10">
        <div className="max-w-[1600px] mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-slate-900">Panel de Control</h1>
              <p className="text-sm text-slate-600 mt-0.5">
                {getGreeting()}, {user?.full_name?.split(' ')[0]} —{' '}
                {currentTime.toLocaleDateString('es-MX', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-emerald-50 rounded-lg">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-xs font-medium text-emerald-700">Sistema operativo</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-[1600px] mx-auto px-6 py-6 space-y-6">
        {/* Error Alert */}
        {error && (
          <Alert variant="error" message={error} onClose={() => {}} />
        )}

        {/* Filters */}
        <FiltersSection
          filters={filters}
          filterOptions={filterOptions}
          onFiltersChange={setFilters}
          onRefresh={refresh}
          onExport={handleExport}
          loading={loading}
        />

        {/* Metrics */}
        <MetricsSection metrics={data?.metrics || null} loading={loading} />

        {/* Charts */}
        <ChartsSection
          statusDistribution={data?.statusDistribution || []}
          trendData={data?.trendData || []}
          districtDistribution={data?.districtDistribution || []}
          loading={loading}
        />

        {/* Performance & Activity */}
        {/* Performance & Activity - MODIFICADO: Ahora están uno debajo del otro */}
        <div className="space-y-6">
          {/* Performance Section - Ocupa todo el ancho */}
          <div>
            <PerformanceSection
              technicianPerformance={data?.technicianPerformance || []}
              supervisorPerformance={data?.supervisorPerformance || []}
              topPerformers={data?.topPerformers || []}
              loading={loading}
            />
          </div>

          {/* Activity Section - Ocupa todo el ancho, debajo de Performance */}
          <div>
            <ActivitySection
              activities={data?.recentActivity || []}
              loading={loading}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
