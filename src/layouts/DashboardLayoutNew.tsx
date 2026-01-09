/**
 * Dashboard Layout - Diseño Unificado
 * Header claro + Sidebar claro + Contenido
 */
import { Outlet } from 'react-router-dom';
import Header from './components/HeaderNew';
import Sidebar from './components/SidebarNew';

const DashboardLayout = () => {
  return (
    <div className="h-screen flex bg-slate-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <Header />

        {/* Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
