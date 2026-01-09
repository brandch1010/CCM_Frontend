import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import Login from '../pages/Login';
import Layout from '../layouts/DashboardLayoutNew';
import Dashboard from '../pages/Dashboard/Dashboard';
import Users from '../pages/Users';
import UploadClients from '../pages/UploadClients/UploadClients';
import CopesPage from '../pages/Copes/Copes';
import EmployeesPage from '../pages/Employees/Employees';
import { TechnicianHome, TechnicianHistory } from '../pages/Technician';
import { SupervisorHome, SupervisorTechnicians, SupervisorApprovals } from '../pages/Supervisor';

export const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />

        {/* Technician Routes - SIN DashboardLayout */}
        <Route
          path="/tecnico"
          element={
            <ProtectedRoute allowedRoles={['TECNICO']}>
              <TechnicianHome />
            </ProtectedRoute>
          }
        />
        <Route
          path="/tecnico/historial"
          element={
            <ProtectedRoute allowedRoles={['TECNICO']}>
              <TechnicianHistory />
            </ProtectedRoute>
          }
        />

        {/* Supervisor Routes - SIN DashboardLayout */}
        <Route
          path="/supervisor"
          element={
            <ProtectedRoute allowedRoles={['SUPERVISOR']}>
              <SupervisorHome />
            </ProtectedRoute>
          }
        />
        <Route
          path="/supervisor/tecnicos"
          element={
            <ProtectedRoute allowedRoles={['SUPERVISOR']}>
              <SupervisorTechnicians />
            </ProtectedRoute>
          }
        />
        <Route
          path="/supervisor/aprobar"
          element={
            <ProtectedRoute allowedRoles={['SUPERVISOR']}>
              <SupervisorApprovals />
            </ProtectedRoute>
          }
        />

        {/* Protected Routes with DashboardLayout */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />

          <Route
            path="users"
            element={
              <ProtectedRoute allowedRoles={['ADMIN', 'SUPER_ADMIN']}>
                <Users />
              </ProtectedRoute>
            }
          />

          <Route
            path="upload"
            element={
              <ProtectedRoute allowedRoles={['ADMIN', 'SUPER_ADMIN']}>
                <UploadClients />
              </ProtectedRoute>
            }
          />

          <Route
            path="copes"
            element={
              <ProtectedRoute allowedRoles={['ADMIN', 'SUPER_ADMIN']}>
                <CopesPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="employees"
            element={
              <ProtectedRoute allowedRoles={['ADMIN', 'SUPER_ADMIN']}>
                <EmployeesPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="my-orders"
            element={
              <div className="bg-white rounded-xl shadow-md p-8 text-center">
                <div className="text-6xl mb-4">🚧</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">En Desarrollo</h2>
                <p className="text-gray-600">Esta funcionalidad estará disponible próximamente.</p>
              </div>
            }
          />

          <Route
            path="clients"
            element={
              <div className="bg-white rounded-xl shadow-md p-8 text-center">
                <div className="text-6xl mb-4">🚧</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">En Desarrollo</h2>
                <p className="text-gray-600">Esta funcionalidad estará disponible próximamente.</p>
              </div>
            }
          />

          <Route
            path="reports"
            element={
              <ProtectedRoute allowedRoles={['SUPERVISOR', 'ADMIN', 'SUPER_ADMIN']}>
                <div className="bg-white rounded-xl shadow-md p-8 text-center">
                  <div className="text-6xl mb-4">🚧</div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">En Desarrollo</h2>
                  <p className="text-gray-600">Esta funcionalidad estará disponible próximamente.</p>
                </div>
              </ProtectedRoute>
            }
          />

          <Route
            path="profile"
            element={
              <div className="bg-white rounded-xl shadow-md p-8 text-center">
                <div className="text-6xl mb-4">🚧</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">En Desarrollo</h2>
                <p className="text-gray-600">Esta funcionalidad estará disponible próximamente.</p>
              </div>
            }
          />

          <Route
            path="settings"
            element={
              <div className="bg-white rounded-xl shadow-md p-8 text-center">
                <div className="text-6xl mb-4">🚧</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">En Desarrollo</h2>
                <p className="text-gray-600">Esta funcionalidad estará disponible próximamente.</p>
              </div>
            }
          />

          <Route
            path="help"
            element={
              <div className="bg-white rounded-xl shadow-md p-8 text-center">
                <div className="text-6xl mb-4">❓</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Centro de Ayuda</h2>
                <p className="text-gray-600 mb-4">¿Necesitas ayuda? Contacta al administrador del sistema.</p>
                <div className="bg-blue-50 rounded-lg p-4 inline-block">
                  <p className="text-sm text-blue-700 font-medium">📧 soporte@sgt.com</p>
                </div>
              </div>
            }
          />
        </Route>

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
};