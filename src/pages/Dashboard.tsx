import { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { ROLE_LABELS } from '../utils/constants';
import { 
  Users, 
  Wrench, 
  CheckCircle2,
  DollarSign,
  FileText,
  UserCheck,
  Clock,
  TrendingUp,
  TrendingDown
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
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

  // Métricas principales (simplificadas)
  const metrics = [
    {
      id: 'ordenes',
      label: 'Órdenes Hoy',
      value: '12',
      change: '+3',
      isPositive: true,
      icon: FileText,
    },
    {
      id: 'proceso',
      label: 'En Proceso',
      value: '4',
      change: '-2',
      isPositive: false,
      icon: Wrench,
    },
    {
      id: 'completadas',
      label: 'Completadas',
      value: '8',
      change: '+5',
      isPositive: true,
      icon: CheckCircle2,
    },
    {
      id: 'tecnicos',
      label: 'Técnicos Activos',
      value: '6',
      change: '+1',
      isPositive: true,
      icon: UserCheck,
    },
    {
      id: 'facturado',
      label: 'Facturado',
      value: '$4,850',
      change: '+$1,200',
      isPositive: true,
      icon: DollarSign,
    }
  ];

  // Actividad reciente (reducida)
  const recentActivity = [
    { id: 1, title: 'Orden #1234 completada', desc: 'Carlos M. - Instalación fibra', time: '2 min' },
    { id: 2, title: 'Orden #1235 asignada', desc: 'Juan P. - Reparación equipo', time: '15 min' },
    { id: 3, title: 'Orden #1236 creada', desc: 'Ana G. - Nueva instalación', time: '32 min' },
    { id: 4, title: 'Orden #1237 completada', desc: 'Miguel L. - Mantenimiento', time: '45 min' },
  ];

  // Técnicos
  const technicians = [
    { id: 1, name: 'Carlos Mendoza', orders: 3, completed: 2, efficiency: 95, status: 'working' },
    { id: 2, name: 'Juan Pérez', orders: 2, completed: 1, efficiency: 78, status: 'available' },
    { id: 3, name: 'Miguel López', orders: 4, completed: 3, efficiency: 88, status: 'working' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-slate-900 mb-1">
                Panel de Control
              </h1>
              <p className="text-sm text-slate-600">
                {getGreeting()}, {user?.full_name?.split(' ')[0]} — {currentTime.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' })}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-[1400px] mx-auto px-6 py-8">
        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
          {metrics.map((metric) => (
            <div
              key={metric.id}
              className="bg-white rounded-lg border border-slate-200 p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
                  <metric.icon className="w-5 h-5 text-slate-700" />
                </div>
                <div className={`flex items-center gap-1 text-xs font-medium ${
                  metric.isPositive ? 'text-emerald-600' : 'text-rose-600'
                }`}>
                  {metric.isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {metric.change}
                </div>
              </div>
              <div className="text-2xl font-semibold text-slate-900 mb-1">
                {metric.value}
              </div>
              <div className="text-sm text-slate-600">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Activity & Technicians */}
          <div className="lg:col-span-2 space-y-6">
            {/* Recent Activity */}
            <div className="bg-white rounded-lg border border-slate-200">
              <div className="px-6 py-4 border-b border-slate-200">
                <h2 className="text-base font-semibold text-slate-900">Actividad Reciente</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div 
                      key={activity.id}
                      className="flex items-start justify-between pb-4 border-b border-slate-100 last:border-0 last:pb-0"
                    >
                      <div>
                        <div className="text-sm font-medium text-slate-900 mb-1">
                          {activity.title}
                        </div>
                        <div className="text-xs text-slate-500">
                          {activity.desc}
                        </div>
                      </div>
                      <div className="text-xs text-slate-400 whitespace-nowrap ml-4">
                        {activity.time}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Technicians Table */}
            <div className="bg-white rounded-lg border border-slate-200">
              <div className="px-6 py-4 border-b border-slate-200">
                <h2 className="text-base font-semibold text-slate-900">Técnicos en Campo</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="text-left text-xs font-medium text-slate-500 px-6 py-3">Técnico</th>
                      <th className="text-center text-xs font-medium text-slate-500 px-6 py-3">Asignadas</th>
                      <th className="text-center text-xs font-medium text-slate-500 px-6 py-3">Completadas</th>
                      <th className="text-center text-xs font-medium text-slate-500 px-6 py-3">Eficiencia</th>
                      <th className="text-center text-xs font-medium text-slate-500 px-6 py-3">Estado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {technicians.map((tech) => (
                      <tr key={tech.id}>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white font-medium text-xs">
                              {tech.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <span className="text-sm font-medium text-slate-900">{tech.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className="text-sm text-slate-900">{tech.orders}</span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className="text-sm text-slate-900">{tech.completed}</span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-center gap-2">
                            <div className="w-20 h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div 
                                className={`h-full ${tech.efficiency >= 90 ? 'bg-emerald-500' : tech.efficiency >= 70 ? 'bg-amber-500' : 'bg-rose-500'}`}
                                style={{ width: `${tech.efficiency}%` }}
                              />
                            </div>
                            <span className="text-sm text-slate-600 w-10">{tech.efficiency}%</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium ${
                            tech.status === 'working' 
                              ? 'bg-blue-50 text-blue-700' 
                              : 'bg-emerald-50 text-emerald-700'
                          }`}>
                            <div className={`w-1.5 h-1.5 rounded-full ${tech.status === 'working' ? 'bg-blue-500' : 'bg-emerald-500'}`} />
                            {tech.status === 'working' ? 'Trabajando' : 'Disponible'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Column - Summary */}
          <div className="space-y-6">
            {/* Daily Summary */}
            <div className="bg-white rounded-lg border border-slate-200">
              <div className="px-6 py-4 border-b border-slate-200">
                <h2 className="text-base font-semibold text-slate-900">Resumen del Día</h2>
              </div>
              <div className="p-6">
                {/* Progress Circle */}
                <div className="flex justify-center mb-6">
                  <div className="relative w-32 h-32">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        fill="none"
                        stroke="#f1f5f9"
                        strokeWidth="8"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        fill="none"
                        stroke="#0f172a"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray="352"
                        strokeDashoffset="117"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-2xl font-semibold text-slate-900">67%</span>
                      <span className="text-xs text-slate-500">Eficiencia</span>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between py-2 border-b border-slate-100">
                    <span className="text-sm text-slate-600">Órdenes Totales</span>
                    <span className="text-base font-semibold text-slate-900">12</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-slate-100">
                    <span className="text-sm text-slate-600">Completadas</span>
                    <span className="text-base font-semibold text-emerald-600">8</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-slate-100">
                    <span className="text-sm text-slate-600">En Proceso</span>
                    <span className="text-base font-semibold text-amber-600">4</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Clock className="w-4 h-4" />
                      <span>Tiempo promedio</span>
                    </div>
                    <span className="text-base font-semibold text-slate-900">45 min</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg border border-slate-200 p-6">
              <h3 className="text-base font-semibold text-slate-900 mb-4">Acciones Rápidas</h3>
              <div className="space-y-2">
                <button className="w-full px-4 py-3 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition-colors">
                  Nueva Orden
                </button>
                <button className="w-full px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-900 text-sm font-medium rounded-lg transition-colors">
                  Ver Reportes
                </button>
                <button className="w-full px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-900 text-sm font-medium rounded-lg transition-colors">
                  Gestionar Técnicos
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;