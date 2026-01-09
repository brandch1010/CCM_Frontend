/**
 * Sección de gráficos del Dashboard
 */
import { useState } from 'react';
import { BarChart3, PieChart, TrendingUp, MapPin } from 'lucide-react';
import type {
  StatusDistribution,
  TrendData,
  DistrictDistribution,
} from '../../../../features/dashboard/types/dashboard.types';
import { STATUS_LABELS, STATUS_COLORS } from '../../../../features/dashboard/types/dashboard.types';

interface ChartsSectionProps {
  statusDistribution: StatusDistribution[];
  trendData: TrendData[];
  districtDistribution: DistrictDistribution[];
  loading: boolean;
}

export const ChartsSection = ({
  statusDistribution,
  trendData,
  districtDistribution,
  loading,
}: ChartsSectionProps) => {
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month'>('month');

  if (loading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="bg-white rounded-xl border border-slate-200 p-6 animate-pulse">
            <div className="h-6 bg-slate-200 rounded w-40 mb-4" />
            <div className="h-64 bg-slate-100 rounded" />
          </div>
        ))}
      </div>
    );
  }

  const maxTrend = Math.max(...trendData.map((d) => d.total), 1);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Gráfico de Tendencia */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-slate-700" />
            <h3 className="text-base font-semibold text-slate-900">Tendencia de Visitas</h3>
          </div>
          <div className="flex gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              onClick={() => setSelectedPeriod('week')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                selectedPeriod === 'week'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Semana
            </button>
            <button
              onClick={() => setSelectedPeriod('month')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                selectedPeriod === 'month'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Mes
            </button>
          </div>
        </div>

        {trendData.length > 0 ? (
          <div className="h-64">
            <div className="flex flex-col h-full">
              {/* Barras */}
              <div className="flex-1 flex items-end gap-1">
                {trendData.slice(-14).map((item, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full flex flex-col gap-0.5" style={{ height: '200px' }}>
                      <div
                        className="w-full bg-emerald-500 rounded-t transition-all hover:bg-emerald-600"
                        style={{ height: `${(item.migrated / maxTrend) * 100}%` }}
                        title={`Migrados: ${item.migrated}`}
                      />
                      <div
                        className="w-full bg-slate-300 rounded-b transition-all hover:bg-slate-400"
                        style={{ height: `${(item.other_status / maxTrend) * 100}%` }}
                        title={`Otros: ${item.other_status}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
              {/* Labels */}
              <div className="flex gap-1 mt-2 pt-2 border-t border-slate-100">
                {trendData.slice(-14).map((item, index) => (
                  <div key={index} className="flex-1 text-center">
                    <span className="text-[10px] text-slate-500">
                      {new Date(item.date).getDate()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            {/* Leyenda */}
            <div className="flex items-center justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-emerald-500" />
                <span className="text-xs text-slate-600">Migrados</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-slate-300" />
                <span className="text-xs text-slate-600">Otros estatus</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-64 flex items-center justify-center text-slate-400">
            Sin datos de tendencia
          </div>
        )}
      </div>

      {/* Distribución por Estatus */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex items-center gap-2 mb-6">
          <PieChart className="w-5 h-5 text-slate-700" />
          <h3 className="text-base font-semibold text-slate-900">Distribución por Estatus</h3>
        </div>

        {statusDistribution.length > 0 ? (
          <div className="space-y-3">
            {statusDistribution.slice(0, 8).map((item) => (
              <div key={item.status} className="group">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-slate-700">{STATUS_LABELS[item.status]}</span>
                  <span className="text-sm font-medium text-slate-900">
                    {item.count} ({item.percentage.toFixed(1)}%)
                  </span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all group-hover:opacity-80"
                    style={{
                      width: `${item.percentage}%`,
                      backgroundColor: STATUS_COLORS[item.status],
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="h-64 flex items-center justify-center text-slate-400">
            Sin datos de distribución
          </div>
        )}
      </div>

      {/* Distribución por Distrito */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 lg:col-span-2">
        <div className="flex items-center gap-2 mb-6">
          <MapPin className="w-5 h-5 text-slate-700" />
          <h3 className="text-base font-semibold text-slate-900">Rendimiento por Distrito</h3>
        </div>

        {districtDistribution.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {districtDistribution.slice(0, 12).map((item) => (
              <div
                key={item.distrito}
                className="bg-slate-50 rounded-lg p-4 hover:bg-slate-100 transition-colors"
              >
                <div className="text-xs text-slate-500 mb-1 truncate" title={item.distrito}>
                  {item.distrito}
                </div>
                <div className="text-xl font-bold text-slate-900">{item.total}</div>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full"
                      style={{ width: `${(item.migrated / item.total) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs text-emerald-600 font-medium">
                    {((item.migrated / item.total) * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="h-32 flex items-center justify-center text-slate-400">
            Sin datos por distrito
          </div>
        )}
      </div>
    </div>
  );
};
