/**
 * Sección de métricas principales del Dashboard
 */
import {
  CheckCircle2,
  Clock,
  TrendingUp,
  Users,
  Calendar,
  Target,
} from 'lucide-react';
import { StatCard } from '../../components/StatCard';
import type { DashboardMetrics } from '../../../../features/dashboard/types/dashboard.types';

interface MetricsSectionProps {
  metrics: DashboardMetrics | null;
  loading: boolean;
}

export const MetricsSection = ({ metrics, loading }: MetricsSectionProps) => {
  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-white rounded-xl border border-slate-200 p-5 animate-pulse">
            <div className="w-10 h-10 bg-slate-200 rounded-lg mb-3" />
            <div className="h-7 bg-slate-200 rounded w-16 mb-2" />
            <div className="h-4 bg-slate-100 rounded w-24" />
          </div>
        ))}
      </div>
    );
  }

  const formatTime = (minutes: number) => {
    if (minutes < 60) return `${Math.round(minutes)} min`;
    const hours = Math.floor(minutes / 60);
    const mins = Math.round(minutes % 60);
    return `${hours}h ${mins}m`;
  };

  const stats = [
    {
      title: 'Total Aprobados',
      value: metrics?.totalApproved?.toLocaleString() || '0',
      icon: <CheckCircle2 className="w-5 h-5" />,
      variant: 'success' as const,
      subtitle: 'Histórico',
    },
    {
      title: 'Hoy',
      value: metrics?.totalToday?.toLocaleString() || '0',
      icon: <Calendar className="w-5 h-5" />,
      variant: 'info' as const,
      subtitle: 'Visitas completadas',
    },
    {
      title: 'Esta Semana',
      value: metrics?.totalWeek?.toLocaleString() || '0',
      icon: <TrendingUp className="w-5 h-5" />,
      variant: 'default' as const,
      subtitle: 'Últimos 7 días',
    },
    {
      title: 'Este Mes',
      value: metrics?.totalMonth?.toLocaleString() || '0',
      icon: <Target className="w-5 h-5" />,
      variant: 'default' as const,
      subtitle: 'Mes actual',
    },
    {
      title: 'Tasa de Éxito',
      value: `${metrics?.successRate?.toFixed(1) || '0'}%`,
      icon: <Users className="w-5 h-5" />,
      variant: (metrics?.successRate || 0) >= 70 ? 'success' as const : 'warning' as const,
      subtitle: 'Migraciones exitosas',
    },
    {
      title: 'Tiempo Promedio',
      value: formatTime(metrics?.avgCompletionTime || 0),
      icon: <Clock className="w-5 h-5" />,
      variant: 'default' as const,
      subtitle: 'Por visita',
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  );
};
