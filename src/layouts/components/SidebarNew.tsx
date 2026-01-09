/**
 * Sidebar Principal - Diseño Unificado
 * Organizado por secciones lógicas, solo rutas existentes
 */
import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import {
  LayoutDashboard,
  Users,
  Building2,
  UserCog,
  Upload,
  BarChart3,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface NavItem {
  name: string;
  path: string;
  icon: React.ElementType;
  roles: string[];
}

interface NavSection {
  title: string;
  items: NavItem[];
}

const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const sections: NavSection[] = [
    {
      title: 'Principal',
      items: [
        { 
          name: 'Dashboard', 
          path: '/dashboard', 
          icon: LayoutDashboard, 
          roles: ['ADMIN', 'SUPER_ADMIN'] 
        },
      ],
    },
    {
      title: 'Gestión',
      items: [
        { 
          name: 'Empleados', 
          path: '/employees', 
          icon: Users, 
          roles: ['ADMIN', 'SUPER_ADMIN'] 
        },
        { 
          name: 'COPEs', 
          path: '/copes', 
          icon: Building2, 
          roles: ['ADMIN', 'SUPER_ADMIN'] 
        },
      ],
    },
    {
      title: 'Datos',
      items: [
        { 
          name: 'Importar Clientes', 
          path: '/upload', 
          icon: Upload, 
          roles: ['ADMIN', 'SUPER_ADMIN'] 
        },
      ],
    },
    {
      title: 'Administración',
      items: [
        { 
          name: 'Usuarios', 
          path: '/users', 
          icon: UserCog, 
          roles: ['ADMIN', 'SUPER_ADMIN'] 
        },
      ],
    },
    {
      title: 'Análisis',
      items: [
        { 
          name: 'Reportes', 
          path: '/reports', 
          icon: BarChart3, 
          roles: ['ADMIN', 'SUPER_ADMIN'] 
        },
      ],
    },
  ];

  const filteredSections = sections
    .map((section) => ({
      ...section,
      items: section.items.filter((item) =>
        user?.role ? item.roles.includes(user.role) : false
      ),
    }))
    .filter((section) => section.items.length > 0);

  const isActive = (path: string) => location.pathname === path;

  return (
    <aside
      className={`
        relative flex flex-col bg-white border-r border-slate-200
        transition-all duration-300 ease-in-out
        ${isCollapsed ? 'w-16' : 'w-56'}
      `}
    >
      {/* Logo / Brand */}
      <div className={`h-14 flex items-center border-b border-slate-200 ${isCollapsed ? 'justify-center px-2' : 'px-4'}`}>
        {!isCollapsed ? (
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
          {filteredSections.map((section) => (
            <div key={section.title}>
              {!isCollapsed && (
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2 px-3">
                  {section.title}
                </p>
              )}
              
              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.path);

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className={`
                        flex items-center gap-3 px-3 py-2.5 rounded-lg
                        transition-all duration-150
                        ${isCollapsed ? 'justify-center' : ''}
                        ${active
                          ? 'bg-slate-900 text-white shadow-sm'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                        }
                      `}
                      title={isCollapsed ? item.name : undefined}
                    >
                      <Icon className={`w-5 h-5 flex-shrink-0 ${active ? 'text-white' : ''}`} />
                      {!isCollapsed && (
                        <span className="text-sm font-medium">{item.name}</span>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </nav>

      {/* Footer - Collapse Button */}
      <div className="p-2 border-t border-slate-200">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={`
            w-full flex items-center gap-2 px-3 py-2 rounded-lg
            text-slate-500 hover:text-slate-700 hover:bg-slate-100
            transition-colors
            ${isCollapsed ? 'justify-center' : ''}
          `}
        >
          {isCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <>
              <ChevronLeft className="w-4 h-4" />
              <span className="text-xs font-medium">Colapsar</span>
            </>
          )}
        </button>
      </div>

      {/* Version */}
      {!isCollapsed && (
        <div className="px-4 py-2 text-center">
          <p className="text-[10px] text-slate-400">v1.0.0</p>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
