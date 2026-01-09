import  ReactNode from 'react';
import { LogOut, User, Users, ClipboardCheck, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate, useLocation } from 'react-router-dom';

interface SupervisorLayoutProps {
  children: ReactNode;
}

/**
 * Layout específico para supervisores
 * Mobile-first con navegación inferior
 */
export const SupervisorLayout = ({ children }: SupervisorLayoutProps) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { path: '/supervisor', icon: LayoutDashboard, label: 'Inicio' },
    { path: '/supervisor/tecnicos', icon: Users, label: 'Técnicos' },
    { path: '/supervisor/aprobar', icon: ClipboardCheck, label: 'Aprobar' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header fijo */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-indigo-600 text-white shadow-lg">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-indigo-500 rounded-full flex items-center justify-center">
              <User size={18} />
            </div>
            <div>
              <p className="font-medium text-sm leading-tight">{user?.full_name || 'Supervisor'}</p>
              <p className="text-xs text-indigo-200">Supervisor</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="p-2 hover:bg-indigo-500 rounded-lg transition-colors"
            title="Cerrar sesión"
          >
            <LogOut size={20} />
          </button>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="pt-16 px-4 min-h-screen">
        {children}
      </main>

      {/* Navegación inferior */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 shadow-lg">
        <div className="flex justify-around items-center py-2">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors ${
                isActive(item.path)
                  ? 'text-indigo-600 bg-indigo-50'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <item.icon size={20} />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
};
