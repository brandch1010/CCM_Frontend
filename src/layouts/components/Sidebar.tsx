import { useState, useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import {
  Home,
  FileText,
  Users,
  UserCog,
  BarChart3,
  Settings,
  Upload,
  Wrench,
  ChevronDown,
  ChevronUp,
  Activity,
  Building2,
  Menu,
  X,
} from 'lucide-react';

interface NavItem {
  name: string;
  to: string;
  icon: React.ElementType;
  roles: string[];
  badge?: number;
  section?: string;
  children?: { name: string; to: string }[];
}

const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['Panel de Control']);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
  const sidebarRef = useRef<HTMLElement>(null);

  const navigation: NavItem[] = [
    { 
      name: 'Panel', 
      to: '/dashboard', 
      icon: Home, 
      roles: ['TECNICO', 'SUPERVISOR', 'ADMIN', 'SUPER_ADMIN'] 
    },
    { name: 'Órdenes', to: '/my-orders', icon: FileText, roles: ['TECNICO', 'SUPERVISOR', 'ADMIN', 'SUPER_ADMIN'], badge: 0, section: 'principal' },
    { name: 'Clientes', to: '/clients', icon: Users, roles: ['TECNICO', 'SUPERVISOR', 'ADMIN', 'SUPER_ADMIN'], section: 'gestion' },
    { name: 'Técnicos', to: '/technicians', icon: Wrench, roles: ['SUPERVISOR', 'ADMIN', 'SUPER_ADMIN'], section: 'gestion' },
    { name: 'Empleados', to: '/employees', icon: Users, roles: ['ADMIN', 'SUPER_ADMIN'] },
    { name: 'COPEs', to: '/copes', icon: Building2, roles: ['ADMIN', 'SUPER_ADMIN'], section: 'gestion' },
    { name: 'Usuarios', to: '/users', icon: UserCog, roles: ['ADMIN', 'SUPER_ADMIN'], section: 'admin' },
    { name: 'Importar', to: '/upload', icon: Upload, roles: ['ADMIN', 'SUPER_ADMIN'], section: 'admin' },
    { name: 'Reportes', to: '/reports', icon: BarChart3, roles: ['SUPERVISOR', 'ADMIN', 'SUPER_ADMIN'], section: 'analisis' },
    { name: 'Actividad', to: '/activity-log', icon: Activity, roles: ['SUPERVISOR', 'ADMIN', 'SUPER_ADMIN'], section: 'analisis' },
    { name: 'Config', to: '/settings', icon: Settings, roles: ['ADMIN', 'SUPER_ADMIN'], section: 'sistema' },
  ];

  const filteredNavigation = navigation.filter((item) =>
    user?.role ? item.roles.includes(user.role) : false
  );

  const sectionLabels: Record<string, string> = {
    principal: 'MAIN',
    gestion: 'GESTIÓN',
    admin: 'ADMIN',
    analisis: 'ANÁLISIS',
    sistema: 'SISTEMA',
  };

  const groupedNavigation = filteredNavigation.reduce((acc, item) => {
    const section = item.section || 'general';
    if (!acc[section]) acc[section] = [];
    acc[section].push(item);
    return acc;
  }, {} as Record<string, NavItem[]>);

  const roleLabels: Record<string, string> = {
    SUPER_ADMIN: 'Super Admin',
    ADMIN: 'Admin',
    SUPERVISOR: 'Supervisor',
    TECNICO: 'Técnico',
  };

  const toggleMenu = (name: string) => {
    setExpandedMenus(prev => 
      prev.includes(name) 
        ? prev.filter(n => n !== name) 
        : [...prev, name]
    );
  };

  const isMenuExpanded = (name: string) => expandedMenus.includes(name);

  // Obtener la posición del ítem para el tooltip
  const handleMouseEnter = (itemName: string, event: React.MouseEvent) => {
    if (!isCollapsed) return;
    
    setHoveredItem(itemName);
    
    const target = event.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();
    
    // Posición relativa al viewport
    setTooltipPosition({
      top: rect.top + rect.height / 2,
      left: rect.right + 8, // 8px de margen
    });
  };

  // Tooltip flotante global
  const FloatingTooltip = () => {
    if (!isCollapsed || !hoveredItem) return null;

    const currentItem = navigation.find(item => item.name === hoveredItem);
    if (!currentItem) return null;

    return (
      <div 
        className="fixed z-[9999] pointer-events-none transition-opacity duration-200"
        style={{
          top: `${tooltipPosition.top}px`,
          left: `${tooltipPosition.left}px`,
          transform: 'translateY(-50%)',
        }}
      >
        <div 
          className="px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap"
          style={{
            background: '#1a1225',
            border: '1px solid rgba(255,255,255,0.1)',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            color: 'white',
          }}
        >
          {currentItem.name}
          <div 
            className="absolute right-full top-1/2 -translate-y-1/2"
            style={{
              width: 0,
              height: 0,
              borderTop: '5px solid transparent',
              borderBottom: '5px solid transparent',
              borderRight: '5px solid #1a1225',
            }}
          />
        </div>
      </div>
    );
  };

  return (
    <>
      <aside
        ref={sidebarRef}
        className={`
          relative flex flex-col
          transition-all duration-300 ease-in-out
          ${isCollapsed ? 'w-[72px]' : 'w-[220px]'}
          border-r border-white/[0.05]
        `}
        style={{
          background: 'linear-gradient(180deg, #1a1225 0%, #0d0a12 100%)',
        }}
      >
        {/* Borde lateral derecho con gradiente */}
        <div 
          className="absolute right-0 top-0 bottom-0 w-[2px]"
          style={{
            background: 'linear-gradient(180deg, #f97316 0%, #ec4899 50%, #8b5cf6 100%)',
          }}
        />

        {/* Header compacto */}
        <div className={`relative z-10 ${isCollapsed ? 'pt-4 px-3' : 'pt-4 px-4'}`}>
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className={`
                w-8 h-8 rounded-lg flex items-center justify-center
                transition-all duration-200
                hover:bg-white/[0.08] text-gray-400 hover:text-white
                ${isCollapsed ? 'mx-auto' : ''}
              `}
            >
              {isCollapsed ? <Menu className="w-4 h-4" /> : <X className="w-4 h-4" />}
            </button>

            {!isCollapsed && (
              <div className="flex-1 ml-3">
                <h2 className="text-sm font-bold text-white truncate">Panel Control</h2>
              </div>
            )}
          </div>

          {/* <div 
            className={`
              flex items-center gap-2 p-2 rounded-xl cursor-pointer
              transition-all duration-200
              hover:bg-white/[0.03]
              ${isCollapsed ? 'justify-center' : ''}
            `}
          >
            <div className="relative flex-shrink-0">
              <div 
                className="w-8 h-8 rounded-full p-[1px]"
                style={{
                  background: 'linear-gradient(135deg, #f97316 0%, #ec4899 100%)',
                }}
              >
                <div className="w-full h-full rounded-full bg-gradient-to-br from-violet-600 to-purple-800 flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">
                    {user?.full_name?.charAt(0).toUpperCase() || 'U'}
                  </span>
                </div>
              </div>
            </div>

            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-[11px] text-gray-500 font-medium truncate">
                  {user?.role ? roleLabels[user.role] : 'Usuario'}
                </p>
                <p className="text-[13px] font-medium text-white truncate">
                  {user?.full_name?.split(' ')[0] || 'Usuario'}
                </p>
              </div>
            )}
          </div>*/}
        </div> 

        {/* Navegación */}
        <nav className="flex-1 overflow-y-auto py-4 px-2 sidebar-scroll">
          <style>{`
            .sidebar-scroll::-webkit-scrollbar {
              width: 4px;
            }
            .sidebar-scroll::-webkit-scrollbar-track {
              background: transparent;
            }
            .sidebar-scroll::-webkit-scrollbar-thumb {
              background: rgba(255,255,255,0.1);
              border-radius: 2px;
            }
          `}</style>
          
          <div className="space-y-4">
            {Object.entries(groupedNavigation).map(([section, items]) => (
              <div key={section}>
                {!isCollapsed && sectionLabels[section] && (
                  <p className="text-[10px] uppercase tracking-wider text-gray-600 mb-2 px-3 font-medium">
                    {sectionLabels[section]}
                  </p>
                )}
                
                <div className="space-y-0.5">
                  {items.map((item) => {
                    const isActive = location.pathname === item.to || 
                      item.children?.some(child => location.pathname === child.to);
                    const hasChildren = item.children && item.children.length > 0;
                    const isExpanded = isMenuExpanded(item.name);
                    const Icon = item.icon;

                    return (
                      <div key={item.to} className="relative">
                        <div
                          onMouseEnter={(e) => handleMouseEnter(item.name, e)}
                          onMouseLeave={() => setHoveredItem(null)}
                        >
                          {hasChildren ? (
                            <button
                              onClick={() => toggleMenu(item.name)}
                              className={`
                                w-full flex items-center gap-2
                                ${isCollapsed ? 'px-2 justify-center' : 'px-3'} py-2 rounded-lg
                                transition-all duration-200
                                ${isActive
                                  ? 'bg-white/[0.08] text-white'
                                  : 'text-gray-400 hover:text-gray-200 hover:bg-white/[0.03]'
                                }
                              `}
                            >
                              <div className={`
                                flex items-center justify-center w-7 h-7 rounded-lg
                                transition-colors duration-200
                                ${isActive ? 'bg-white/10' : ''}
                              `}>
                                <Icon className="w-4 h-4" />
                              </div>
                              {!isCollapsed && (
                                <>
                                  <span className="text-[13px] font-medium flex-1 text-left truncate">
                                    {item.name}
                                  </span>
                                  <div className={`
                                    transition-transform duration-200
                                    ${isExpanded ? 'rotate-180' : ''}
                                  `}>
                                    <ChevronUp className="w-3 h-3 text-gray-500" />
                                  </div>
                                </>
                              )}
                            </button>
                          ) : (
                            <NavLink
                              to={item.to}
                              className={`
                                flex items-center gap-2
                                ${isCollapsed ? 'px-2 justify-center' : 'px-3'} py-2 rounded-lg
                                transition-all duration-200
                                ${isActive
                                  ? 'bg-white/[0.08] text-white'
                                  : 'text-gray-400 hover:text-gray-200 hover:bg-white/[0.03]'
                                }
                              `}
                            >
                              <div className={`
                                flex items-center justify-center w-7 h-7 rounded-lg
                                transition-colors duration-200
                                ${isActive ? 'bg-white/10' : ''}
                              `}>
                                <Icon className="w-4 h-4" />
                              </div>
                              {!isCollapsed && (
                                <>
                                  <span className="text-[13px] font-medium flex-1 truncate">
                                    {item.name}
                                  </span>
                                  {item.badge !== undefined && item.badge > 0 && (
                                    <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-gradient-to-r from-orange-500 to-rose-500 text-white rounded-full min-w-[18px] text-center">
                                      {item.badge}
                                    </span>
                                  )}
                                </>
                              )}
                            </NavLink>
                          )}
                        </div>

                        {hasChildren && !isCollapsed && (
                          <div 
                            className={`
                              overflow-hidden transition-all duration-200
                              ${isExpanded ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}
                            `}
                          >
                            <div className="ml-6 pl-3 border-l border-white/[0.06] mt-0.5 space-y-0.5">
                              {item.children?.map((child) => {
                                const isChildActive = location.pathname === child.to;
                                return (
                                  <NavLink
                                    key={child.to}
                                    to={child.to}
                                    className={`
                                      block py-1.5 px-2 rounded text-xs font-medium
                                      transition-colors duration-150
                                      ${isChildActive 
                                        ? 'text-white bg-white/[0.06]' 
                                        : 'text-gray-500 hover:text-gray-300 hover:bg-white/[0.02]'
                                      }
                                    `}
                                  >
                                    {child.name}
                                  </NavLink>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </nav>

        <div className="p-3 border-t border-white/[0.05]">
          {!isCollapsed ? (
            <div className="text-center">
              <p className="text-[10px] text-gray-600">
                v1.0.0
              </p>
            </div>
          ) : (
            <div className="flex justify-center">
              <div className="w-1 h-1 rounded-full bg-gray-600" />
            </div>
          )}
        </div>
      </aside>

      {/* Tooltip flotante global */}
      <FloatingTooltip />
    </>
  );
};

export default Sidebar;