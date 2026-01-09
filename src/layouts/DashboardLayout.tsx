import { Outlet } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/SidebarNew';

const Layout = () => {
  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header fijo arriba */}
      <Header />

      {/* Contenedor principal: sidebar + contenido */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar con scroll independiente */}
        <Sidebar />

        {/* Contenido principal con scroll independiente */}
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;