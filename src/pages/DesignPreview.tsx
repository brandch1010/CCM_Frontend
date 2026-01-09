/**
 * Preview del nuevo diseño - Para visualización
 * Ejecutar como componente independiente para ver el diseño
 */
import { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  Building2,
  UserCog,
  Upload,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Bell,
  ChevronDown,
  User,
  Settings,
  LogOut,
  Menu,
  CheckCircle2,
  Clock,
  TrendingUp,
  Calendar,
  Target,
} from 'lucide-react';

/** Preview Component - Muestra el diseño completo */
const DesignPreview = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const sections = [
    {
      title: 'Principal',
      items: [{ name: 'Dashboard', icon: LayoutDashboard, active: true }],
    },
    {
      title: 'Gestión',
      items: [
        { name: 'Empleados', icon: Users, active: false },
        { name: 'COPEs', icon: Building2, active: false },
      ],
    },
    {
      title: 'Datos',
      items: [{ name: 'Importar Clientes', icon: Upload, active: false }],
    },
    {
      title: 'Administración',
      items: [{ name: 'Usuarios', icon: UserCog, active: false }],
    },
    {
      title: 'Análisis',
      items: [{ name: 'Reportes', icon: BarChart3, active: false }],
    },
  ];

  const metrics = [
    { title: 'Total Aprobados', value: '1,234', icon: CheckCircle2, color: 'emerald' },
    { title: 'Hoy', value: '45', icon: Calendar, color: 'blue' },
    { title: 'Esta Semana', value: '312', icon: TrendingUp, color: 'slate' },
    { title: 'Este Mes', value: '1,089', icon: Target, color: 'slate' },
    { title: 'Tasa de Éxito', value: '78.5%', icon: Users, color: 'emerald' },
    { title: 'Tiempo Promedio', value: '32 min', icon: Clock, color: 'slate' },
  ];

  return (
    <div className="h-screen flex bg-slate-50 font-sans">
      {/* ========== SIDEBAR ========== */}
      <aside
        className={`
          relative flex flex-col bg-white border-r border-slate-200
          transition-all duration-300 ease-in-out
          ${sidebarCollapsed ? 'w-16' : 'w-56'}
        `}
      >
        {/* Logo */}
        <div className={`h-14 flex items-center border-b border-slate-200 ${sidebarCollapsed ? 'justify-center px-2' : 'px-4'}`}>
          {!sidebarCollapsed ? (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <div>
                <h1 className="font-bold text-slate-900 text-sm">CCM</h1>
                <p className="text-[10px] text-slate-500 -mt-0.5">Control de Clientes por Migrar</p>
              </div>
            </div>
          ) : (
            <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-2">
          <div className="space-y-6">
            {sections.map((section) => (
              <div key={section.title}>
                {!sidebarCollapsed && (
                  <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2 px-3">
                    {section.title}
                  </p>
                )}
                <div className="space-y-1">
                  {section.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.name}
                        className={`
                          w-full flex items-center gap-3 px-3 py-2.5 rounded-lg
                          transition-all duration-150
                          ${sidebarCollapsed ? 'justify-center' : ''}
                          ${item.active
                            ? 'bg-slate-900 text-white shadow-sm'
                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                          }
                        `}
                      >
                        <Icon className="w-5 h-5 flex-shrink-0" />
                        {!sidebarCollapsed && (
                          <span className="text-sm font-medium">{item.name}</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </nav>

        {/* Collapse Button */}
        <div className="p-2 border-t border-slate-200">
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className={`
              w-full flex items-center gap-2 px-3 py-2 rounded-lg
              text-slate-500 hover:text-slate-700 hover:bg-slate-100
              transition-colors
              ${sidebarCollapsed ? 'justify-center' : ''}
            `}
          >
            {sidebarCollapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <>
                <ChevronLeft className="w-4 h-4" />
                <span className="text-xs font-medium">Colapsar</span>
              </>
            )}
          </button>
        </div>
      </aside>

      {/* ========== MAIN AREA ========== */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* ========== HEADER ========== */}
        <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
          <div className="px-6">
            <div className="flex items-center justify-between h-14">
              {/* Breadcrumb */}
              <div className="flex items-center gap-2 text-sm">
                <button className="lg:hidden p-2 -ml-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg">
                  <Menu className="w-5 h-5" />
                </button>
                <span className="text-slate-500">CCM</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
                <span className="font-medium text-slate-900">Dashboard</span>
              </div>

              {/* Right Actions */}
              <div className="flex items-center gap-1">
                {/* Notifications */}
                <button className="relative p-2 rounded-lg text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-colors">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full" />
                </button>

                <div className="w-px h-6 bg-slate-200 mx-2" />

                {/* User Menu */}
                <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-2 p-1.5 pr-3 rounded-lg hover:bg-slate-100 transition-colors"
                  >
                    <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
                      <span className="text-white text-sm font-semibold">A</span>
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-slate-900 leading-tight">Admin</p>
                      <p className="text-xs text-slate-500">Administrador</p>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {userMenuOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
                      <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
                        <p className="text-sm font-semibold text-slate-900">Admin Usuario</p>
                        <p className="text-xs text-slate-500">admin@sgt.com</p>
                      </div>
                      <div className="py-1">
                        <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50">
                          <User className="w-4 h-4 text-slate-400" />
                          Mi perfil
                        </button>
                        <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50">
                          <Settings className="w-4 h-4 text-slate-400" />
                          Configuración
                        </button>
                      </div>
                      <div className="border-t border-slate-100 py-1">
                        <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-rose-600 hover:bg-rose-50">
                          <LogOut className="w-4 h-4" />
                          Cerrar sesión
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* ========== CONTENT ========== */}
        <main className="flex-1 overflow-y-auto p-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-semibold text-slate-900">Panel de Control</h1>
            <p className="text-sm text-slate-500 mt-1">
              Buenos días, Admin — Lunes, 6 de enero de 2025
            </p>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
            {metrics.map((metric, index) => {
              const Icon = metric.icon;
              const colorClasses = {
                emerald: 'bg-emerald-100 text-emerald-700',
                blue: 'bg-blue-100 text-blue-700',
                slate: 'bg-slate-100 text-slate-700',
              };
              return (
                <div key={index} className="bg-white rounded-xl border border-slate-200 p-4">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${colorClasses[metric.color as keyof typeof colorClasses]}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="text-xl font-bold text-slate-900">{metric.value}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{metric.title}</div>
                </div>
              );
            })}
          </div>

          {/* Content Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="font-semibold text-slate-900 mb-4">Distribución por Estatus</h3>
              <div className="space-y-3">
                {['Migrado', 'Requiere PON', 'Con Cita', 'No se localiza'].map((status, i) => (
                  <div key={status}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-600">{status}</span>
                      <span className="font-medium text-slate-900">{[65, 15, 12, 8][i]}%</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${['bg-emerald-500', 'bg-blue-500', 'bg-violet-500', 'bg-amber-500'][i]}`}
                        style={{ width: `${[65, 15, 12, 8][i]}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="font-semibold text-slate-900 mb-4">Actividad Reciente</h3>
              <div className="space-y-3">
                {[
                  { name: 'Cliente #12345', action: 'Migrado', time: '5 min' },
                  { name: 'Cliente #12346', action: 'Con Cita', time: '12 min' },
                  { name: 'Cliente #12347', action: 'Migrado', time: '18 min' },
                  { name: 'Cliente #12348', action: 'Requiere PON', time: '25 min' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-slate-900">{item.name}</p>
                      <p className="text-xs text-slate-500">{item.action}</p>
                    </div>
                    <span className="text-xs text-slate-400">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default DesignPreview;
