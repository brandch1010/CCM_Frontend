import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  ChevronDown,
  User,
  Settings,
  HelpCircle,
  LogOut,
  Search,
  Shield,
  Activity,
  Zap,
  X,
  Command,
  Sparkles,
  Clock,
  CheckCircle2,
  TrendingUp
} from 'lucide-react';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());
  const menuRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const roleConfig: Record<string, { label: string; color: string; gradient: string }> = {
    SUPER_ADMIN: { 
      label: 'Super Admin', 
      color: 'text-violet-400',
      gradient: 'from-violet-500 to-purple-600'
    },
    ADMIN: { 
      label: 'Administrador', 
      color: 'text-sky-400',
      gradient: 'from-sky-500 to-blue-600'
    },
    SUPERVISOR: { 
      label: 'Supervisor', 
      color: 'text-emerald-400',
      gradient: 'from-emerald-500 to-teal-600'
    },
    TECNICO: { 
      label: 'Técnico', 
      color: 'text-amber-400',
      gradient: 'from-amber-500 to-orange-600'
    },
  };

  const currentRole = user?.role ? roleConfig[user.role] : null;

  // Update time
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Keyboard shortcut for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
        setTimeout(() => searchRef.current?.focus(), 100);
      }
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setSearchQuery('');
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const quickStats = [
    { label: 'Órdenes hoy', value: '12', trend: '+3', icon: TrendingUp, color: 'text-emerald-400' },
    { label: 'Pendientes', value: '4', icon: Clock, color: 'text-amber-400' },
    { label: 'Completadas', value: '8', icon: CheckCircle2, color: 'text-blue-400' },
  ];

  return (
    <>
      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800/50">
        <div className="px-6">
          <div className="flex items-center justify-between h-16">
            {/* Left Section - Quick Stats */}
            <div className="hidden xl:flex items-center gap-6">
              {quickStats.map((stat, index) => (
                <div 
                  key={stat.label}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-9 h-9 bg-slate-800/80 rounded-xl flex items-center justify-center border border-slate-700/50 group-hover:border-slate-600 transition-colors">
                    <stat.icon className={`w-4 h-4 ${stat.color}`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-lg font-bold text-white">{stat.value}</span>
                      {stat.trend && (
                        <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded-full">
                          {stat.trend}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-500 font-medium">{stat.label}</span>
                  </div>
                  {index < quickStats.length - 1 && (
                    <div className="w-px h-8 bg-slate-800 ml-3" />
                  )}
                </div>
              ))}
            </div>

            {/* Center Section - Search Trigger */}
            <div className="flex-1 flex justify-center px-4">
              <button
                onClick={() => setIsSearchOpen(true)}
                className="flex items-center gap-3 px-4 py-2.5 bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 hover:border-slate-600 rounded-xl transition-all duration-200 group w-full max-w-md"
              >
                <Search className="w-4 h-4 text-slate-500 group-hover:text-slate-400" />
                <span className="text-sm text-slate-500 group-hover:text-slate-400 flex-1 text-left">
                  Buscar órdenes, clientes, técnicos...
                </span>
                <div className="hidden sm:flex items-center gap-1 px-2 py-1 bg-slate-700/50 rounded-lg">
                  <Command className="w-3 h-3 text-slate-400" />
                  <span className="text-[10px] font-medium text-slate-400">K</span>
                </div>
              </button>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-2">
              {/* Time Display */}
              <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-slate-800/50 rounded-xl border border-slate-700/50">
                <Clock className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-xs font-mono text-slate-400">
                  {currentTime.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>

              {/* System Status */}
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                <div className="relative">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                  <div className="absolute inset-0 bg-emerald-400 rounded-full animate-ping opacity-75" />
                </div>
                <span className="text-xs font-medium text-emerald-400">Online</span>
              </div>

              {/* Notifications */}
              <div className="relative" ref={notificationsRef}>
                <button
                  onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                  className={`
                    relative p-2.5 rounded-xl transition-all duration-200
                    ${isNotificationsOpen 
                      ? 'bg-slate-800 text-white' 
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                    }
                  `}
                >
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-slate-900" />
                </button>

                {isNotificationsOpen && (
                  <div className="absolute right-0 mt-2 w-96 bg-slate-900 rounded-2xl shadow-2xl border border-slate-800 overflow-hidden animate-dropdown">
                    <div className="p-4 bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-800">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Bell className="w-4 h-4 text-blue-400" />
                          <span className="text-sm font-semibold text-white">Notificaciones</span>
                        </div>
                        <button className="text-xs font-medium text-blue-400 hover:text-blue-300 px-2 py-1 hover:bg-blue-400/10 rounded-lg transition-colors">
                          Marcar leídas
                        </button>
                      </div>
                    </div>
                    <div className="p-8 flex flex-col items-center">
                      <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mb-4">
                        <Sparkles className="w-7 h-7 text-slate-600" />
                      </div>
                      <p className="text-sm font-medium text-slate-300">Todo al día</p>
                      <p className="text-xs text-slate-500 mt-1">No hay notificaciones pendientes</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Divider */}
              <div className="h-8 w-px bg-slate-800 mx-1" />

              {/* User Menu */}
              <div className="relative" ref={menuRef}>
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className={`
                    flex items-center gap-3 p-1.5 pr-3 rounded-xl transition-all duration-200
                    ${isUserMenuOpen 
                      ? 'bg-slate-800' 
                      : 'hover:bg-slate-800/50'
                    }
                  `}
                >
                  <div className="relative">
                    <div className={`w-10 h-10 bg-gradient-to-br ${currentRole?.gradient || 'from-blue-500 to-violet-600'} rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
                      {user?.full_name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-slate-900" />
                  </div>
                  <div className="hidden lg:block text-left">
                    <div className="text-sm font-semibold text-white truncate max-w-[120px]">
                      {user?.full_name?.split(' ')[0]}
                    </div>
                    <div className={`text-[10px] font-medium ${currentRole?.color || 'text-slate-400'}`}>
                      {currentRole?.label || 'Usuario'}
                    </div>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${isUserMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-72 bg-slate-900 rounded-2xl shadow-2xl border border-slate-800 overflow-hidden animate-dropdown">
                    {/* User Card */}
                    <div className={`p-4 bg-gradient-to-br ${currentRole?.gradient || 'from-blue-600 to-violet-600'}`}>
                      <div className="flex items-center gap-3">
                        <div className="w-14 h-14 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center text-white font-bold text-xl">
                          {user?.full_name?.charAt(0).toUpperCase() || 'U'}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-base font-bold text-white truncate">
                            {user?.full_name}
                          </p>
                          <p className="text-xs text-white/70 truncate">
                            @{user?.username}
                          </p>
                          <div className="mt-1.5 inline-flex items-center gap-1.5 px-2 py-0.5 bg-white/20 backdrop-blur rounded-full">
                            <Zap className="w-3 h-3 text-amber-300" />
                            <span className="text-[10px] font-semibold text-white">
                              {currentRole?.label}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Menu Items */}
                    <div className="p-2">
                      {[
                        { icon: User, label: 'Mi perfil', path: '/profile', desc: 'Ver y editar perfil' },
                        { icon: Activity, label: 'Mi actividad', path: '/activity', desc: 'Historial de acciones' },
                        { icon: Settings, label: 'Configuración', path: '/settings', desc: 'Preferencias del sistema' },
                        { icon: HelpCircle, label: 'Ayuda', path: '/help', desc: 'Centro de soporte' },
                      ].map((item) => (
                        <button
                          key={item.path}
                          onClick={() => {
                            navigate(item.path);
                            setIsUserMenuOpen(false);
                          }}
                          className="w-full flex items-center gap-3 px-3 py-3 text-left hover:bg-slate-800/50 rounded-xl transition-colors group"
                        >
                          <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center group-hover:bg-slate-700 transition-colors">
                            <item.icon className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                          </div>
                          <div className="flex-1">
                            <span className="text-sm font-medium text-white">{item.label}</span>
                            <p className="text-[10px] text-slate-500">{item.desc}</p>
                          </div>
                        </button>
                      ))}
                    </div>

                    {/* Footer */}
                    <div className="p-3 border-t border-slate-800 bg-slate-900/50">
                      <div className="flex items-center gap-2 text-xs text-slate-500 mb-3 px-2">
                        <Shield className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Sesión segura</span>
                        <span className="text-slate-700">•</span>
                        <span>{currentTime.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 rounded-xl transition-colors border border-rose-500/20"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Cerrar sesión</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Search Modal */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm animate-fadeIn"
            onClick={() => {
              setIsSearchOpen(false);
              setSearchQuery('');
            }}
          />
          
          {/* Search Panel */}
          <div className="relative w-full max-w-2xl mx-4 animate-searchSlide">
            <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden">
              {/* Search Input */}
              <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-800">
                <Search className="w-5 h-5 text-blue-500" />
                <input
                  ref={searchRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar órdenes, clientes, técnicos..."
                  className="flex-1 bg-transparent text-white text-lg outline-none placeholder:text-slate-500"
                  autoFocus
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="p-1 text-slate-500 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
                <div className="flex items-center gap-1 px-2 py-1 bg-slate-800 rounded-lg">
                  <span className="text-[10px] text-slate-500">ESC</span>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="p-4">
                <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-3 px-2">
                  Accesos rápidos
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: 'Nueva orden', icon: Zap, bgColor: 'bg-blue-500/20', textColor: 'text-blue-400' },
                    { label: 'Ver clientes', icon: User, bgColor: 'bg-violet-500/20', textColor: 'text-violet-400' },
                    { label: 'Reportes', icon: TrendingUp, bgColor: 'bg-emerald-500/20', textColor: 'text-emerald-400' },
                    { label: 'Configuración', icon: Settings, bgColor: 'bg-amber-500/20', textColor: 'text-amber-400' },
                  ].map((action) => (
                    <button
                      key={action.label}
                      className="flex items-center gap-3 p-3 bg-slate-800/50 hover:bg-slate-800 rounded-xl transition-colors group"
                    >
                      <div className={`w-9 h-9 ${action.bgColor} rounded-lg flex items-center justify-center`}>
                        <action.icon className={`w-4 h-4 ${action.textColor}`} />
                      </div>
                      <span className="text-sm font-medium text-slate-300 group-hover:text-white">
                        {action.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Search Tips */}
              <div className="px-5 py-3 bg-slate-800/30 border-t border-slate-800/50">
                <div className="flex items-center gap-4 text-[10px] text-slate-500">
                  <span className="flex items-center gap-1">
                    <span className="px-1.5 py-0.5 bg-slate-800 rounded">↑↓</span> navegar
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="px-1.5 py-0.5 bg-slate-800 rounded">↵</span> seleccionar
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="px-1.5 py-0.5 bg-slate-800 rounded">esc</span> cerrar
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes dropdown {
          from {
            opacity: 0;
            transform: translateY(-8px) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes searchSlide {
          from {
            opacity: 0;
            transform: translateY(-20px) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-dropdown {
          animation: dropdown 0.2s ease-out;
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .animate-searchSlide {
          animation: searchSlide 0.25s ease-out;
        }
      `}</style>
    </>
  );
};

export default Header;