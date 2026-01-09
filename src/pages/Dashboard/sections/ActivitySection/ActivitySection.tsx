/**
 * Sección de actividad reciente del Dashboard
 */
import { Clock, MapPin, User, CheckCircle2 } from 'lucide-react';
import { Badge } from '../../../../components/ui';
import type { RecentActivity } from '../../../../features/dashboard/types/dashboard.types';
import { STATUS_LABELS } from '../../../../features/dashboard/types/dashboard.types';
import type { VisitStatus } from '../../../../features/visits/types/visit.types';

interface ActivitySectionProps {
  activities: RecentActivity[];
  loading: boolean;
}

const getStatusVariant = (status: VisitStatus) => {
  switch (status) {
    case 'MIGRADO':
      return 'success';
    case 'EN_PROCESO':
      return 'info';
    case 'CON_CITA':
    case 'PENDIENTE':
      return 'warning';
    case 'BAJA':
    case 'NO_SE_LOCALIZA':
      return 'error';
    default:
      return 'neutral';
  }
};

const formatTimeAgo = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'Ahora';
  if (diffMins < 60) return `${diffMins} min`;
  if (diffHours < 24) return `${diffHours}h`;
  if (diffDays < 7) return `${diffDays}d`;
  return date.toLocaleDateString('es-MX', { day: 'numeric', month: 'short' });
};

export const ActivitySection = ({ activities, loading }: ActivitySectionProps) => {
  if (loading) {
    return (
      <div className="bg-white rounded-xl border border-slate-200">
        <div className="p-4 border-b border-slate-200">
          <div className="h-6 bg-slate-200 rounded w-40 animate-pulse" />
        </div>
        <div className="p-4 space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex gap-3 animate-pulse">
              <div className="w-10 h-10 bg-slate-200 rounded-lg" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-slate-200 rounded w-3/4" />
                <div className="h-3 bg-slate-100 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200">
      <div className="p-4 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-slate-700" />
          <h3 className="text-base font-semibold text-slate-900">Actividad Reciente</h3>
        </div>
        <span className="text-xs text-slate-500">Últimas 24h</span>
      </div>

      <div className="divide-y divide-slate-100">
        {activities.length > 0 ? (
          activities.map((activity) => (
            <div
              key={activity.assignment_id}
              className="p-4 hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900 truncate">
                        {activity.client_name}
                      </p>
                      <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
                        <div className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          <span className="truncate">{activity.technician_name}</span>
                        </div>
                        <span>•</span>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          <span className="truncate">{activity.distrito}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <Badge variant={getStatusVariant(activity.status) as any}>
                        {STATUS_LABELS[activity.status]}
                      </Badge>
                      <span className="text-xs text-slate-400">
                        {formatTimeAgo(activity.completed_at)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="p-8 text-center text-slate-400">
            <Clock className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">Sin actividad reciente</p>
          </div>
        )}
      </div>

      {activities.length > 0 && (
        <div className="p-3 border-t border-slate-100">
          <button className="w-full py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
            Ver todo el historial
          </button>
        </div>
      )}
    </div>
  );
};