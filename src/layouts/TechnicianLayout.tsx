import { ReactNode } from 'react';
import { LogOut, User, History, Search } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate, useLocation } from 'react-router-dom';

interface TechnicianLayoutProps {
  children: ReactNode;
}

/**
 * Layout específico para técnicos
 * Mobile-first, sin sidebar, header minimalista
 */
export const TechnicianLayout = ({ children }: TechnicianLayoutProps) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isHistoryPage = location.pathname.includes('/historial');

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header fijo */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900 text-white shadow-lg">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-slate-700 rounded-full flex items-center justify-center">
              <User size={18} />
            </div>
            <div>
              <p className="font-medium text-sm leading-tight">{user?.full_name || 'Técnico'}</p>
              <p className="text-xs text-slate-400">Técnico de campo</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Botón HOME - solo visible si NO estamos en home */}
            {isHistoryPage && (
              <button
                onClick={() => navigate('/tecnico')}
                className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
                title="Buscar clientes"
              >
                <Search size={20} />
              </button>
            )}
            
            {/* Botón HISTORIAL - solo visible si NO estamos en historial */}
            {!isHistoryPage && (
              <button
                onClick={() => navigate('/tecnico/historial')}
                className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
                title="Mi historial"
              >
                <History size={20} />
              </button>
            )}
            
            <button
              onClick={handleLogout}
              className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
              title="Cerrar sesión"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Contenido principal con padding para el header */}
      <main className="pt-16 pb-6 px-4 min-h-screen">
        {children}
      </main>
    </div>
  );
};