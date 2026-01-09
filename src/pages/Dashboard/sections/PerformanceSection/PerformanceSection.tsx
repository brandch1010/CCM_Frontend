/**
 * Sección de rendimiento de técnicos y supervisores
 */
import { useState } from 'react';
import { Users, Award, Clock, TrendingUp, ChevronRight } from 'lucide-react';
import type {
  TechnicianPerformance,
  SupervisorPerformance,
  TopPerformer,
} from '../../../../features/dashboard/types/dashboard.types';

interface PerformanceSectionProps {
  technicianPerformance: TechnicianPerformance[];
  supervisorPerformance: SupervisorPerformance[];
  topPerformers: TopPerformer[];
  loading: boolean;
}

export const PerformanceSection = ({
  technicianPerformance,
  supervisorPerformance,
  topPerformers,
  loading,
}: PerformanceSectionProps) => {
  const [activeTab, setActiveTab] = useState<'technicians' | 'supervisors'>('technicians');

  if (loading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6 animate-pulse">
          <div className="h-6 bg-slate-200 rounded w-40 mb-4" />
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-12 bg-slate-100 rounded" />
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-6 animate-pulse">
          <div className="h-6 bg-slate-200 rounded w-32 mb-4" />
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-10 bg-slate-100 rounded" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const formatTime = (minutes: number) => {
    if (minutes < 60) return `${Math.round(minutes)}m`;
    return `${(minutes / 60).toFixed(1)}h`;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Tabla de rendimiento */}
      <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200">
        <div className="p-4 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-slate-700" />
              <h3 className="text-base font-semibold text-slate-900">Rendimiento del Equipo</h3>
            </div>
            <div className="flex gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                onClick={() => setActiveTab('technicians')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                  activeTab === 'technicians'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Técnicos
              </button>
              <button
                onClick={() => setActiveTab('supervisors')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                  activeTab === 'supervisors'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Supervisores
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          {activeTab === 'technicians' ? (
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left text-xs font-medium text-slate-500 px-4 py-3">Técnico</th>
                  <th className="text-center text-xs font-medium text-slate-500 px-4 py-3">Visitas</th>
                  <th className="text-center text-xs font-medium text-slate-500 px-4 py-3">Migrados</th>
                  <th className="text-center text-xs font-medium text-slate-500 px-4 py-3">Éxito</th>
                  <th className="text-center text-xs font-medium text-slate-500 px-4 py-3">Tiempo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {technicianPerformance.slice(0, 10).map((tech) => (
                  <tr key={tech.technician_id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white text-xs font-semibold">
                          {tech.full_name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-slate-900">{tech.full_name}</div>
                          <div className="text-xs text-slate-500">{tech.employee_number}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="text-sm font-medium text-slate-900">{tech.total_visits}</span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="text-sm font-medium text-emerald-600">{tech.migrated_count}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              tech.success_rate >= 70
                                ? 'bg-emerald-500'
                                : tech.success_rate >= 50
                                ? 'bg-amber-500'
                                : 'bg-rose-500'
                            }`}
                            style={{ width: `${tech.success_rate}%` }}
                          />
                        </div>
                        <span className="text-xs text-slate-600 w-10">
                          {tech.success_rate.toFixed(0)}%
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="text-xs text-slate-600">
                        {formatTime(tech.avg_completion_time)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left text-xs font-medium text-slate-500 px-4 py-3">Supervisor</th>
                  <th className="text-center text-xs font-medium text-slate-500 px-4 py-3">Aprobados</th>
                  <th className="text-center text-xs font-medium text-slate-500 px-4 py-3">Técnicos</th>
                  <th className="text-center text-xs font-medium text-slate-500 px-4 py-3">Tiempo Aprob.</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {supervisorPerformance.slice(0, 10).map((sup) => (
                  <tr key={sup.supervisor_id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center text-white text-xs font-semibold">
                          {sup.full_name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-slate-900">{sup.full_name}</div>
                          <div className="text-xs text-slate-500">{sup.employee_number}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="text-sm font-medium text-slate-900">{sup.total_approved}</span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="text-sm text-slate-600">{sup.technicians_count}</span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="text-xs text-slate-600">
                        {formatTime(sup.avg_approval_time)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {(activeTab === 'technicians' ? technicianPerformance : supervisorPerformance).length === 0 && (
          <div className="p-8 text-center text-slate-400">Sin datos disponibles</div>
        )}
      </div>

      {/* Top Performers */}
      <div className="bg-white rounded-xl border border-slate-200">
        <div className="p-4 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" />
            <h3 className="text-base font-semibold text-slate-900">Top Performers</h3>
          </div>
        </div>

        <div className="p-4 space-y-3">
          {topPerformers.slice(0, 5).map((performer, index) => (
            <div
              key={performer.technician_id}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm ${
                  index === 0
                    ? 'bg-amber-500'
                    : index === 1
                    ? 'bg-slate-400'
                    : index === 2
                    ? 'bg-amber-700'
                    : 'bg-slate-300'
                }`}
              >
                {index + 1}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-slate-900 truncate">
                  {performer.full_name}
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span>{performer.total_migrated} migrados</span>
                  <span>•</span>
                  <span className="text-emerald-600">{performer.success_rate.toFixed(0)}%</span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </div>
          ))}

          {topPerformers.length === 0 && (
            <div className="p-4 text-center text-slate-400 text-sm">Sin datos disponibles</div>
          )}
        </div>
      </div>
    </div>
  );
};
