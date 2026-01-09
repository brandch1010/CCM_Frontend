import { useState, useCallback } from 'react';
import { Plus, Users, Upload, Key, Loader2 } from 'lucide-react';

// Hooks
import { useEmployees } from './hooks/useEmployees';
import { useEmployeeActions } from './hooks/useEmployeeActions';

// Sections
import { EmployeeStatsSection } from './sections/EmployeeStatsSection/EmployeeStatsSection';
import { EmployeeFiltersSection } from './sections/EmployeeFiltersSection/EmployeeFiltersSection';
import { EmployeeListSection } from './sections/EmployeeListSection/EmployeeListSection';
import { EmployeeFormSection } from './sections/EmployeeFormSection/EmployeeFormSection';
import { EmployeeUploadSection } from './sections/EmployeeUploadSection/EmployeeUploadSection';
import { CredentialsSection } from './sections/CredentialsSection/CredentialsSection';

// API
import { employeeApi } from '../../features/employees/api/employeeApi';

// Types
import type { Employee, CreateEmployeeDTO, EmployeeFilters } from '../../features/employees/types/employee.types';

type TabType = 'list' | 'upload' | 'credentials';

const EmployeesPage = () => {
  // UI State
  const [activeTab, setActiveTab] = useState<TabType>('list');
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  
  // Estado para modal de credencial individual (supervisores sin expediente)
  const [showCredentialModal, setShowCredentialModal] = useState(false);
  const [credentialTarget, setCredentialTarget] = useState<Employee | null>(null);
  const [customUsername, setCustomUsername] = useState('');
  const [generatingCredential, setGeneratingCredential] = useState(false);

  // Data hooks
  const { 
    employees,
    pagination,
    supervisors,
    divisions,
    areas,
    stats,
    loading,
    filters,
    setFilters,
    setPage,
    loadAreas,
    refresh
  } = useEmployees();

  // Action hooks
  const showSuccess = useCallback((msg: string) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(''), 3000);
  }, []);

  const { 
    isSubmitting, 
    createEmployee, 
    updateEmployee, 
    deactivateEmployee,
    uploadEmployees,
    generateCredentials
  } = useEmployeeActions(
    () => {
      refresh();
      setShowModal(false);
      setEditingEmployee(null);
      showSuccess('Operación exitosa');
    },
    (err) => setError(err)
  );

  // Handlers
  const handleCreate = useCallback(() => {
    setEditingEmployee(null);
    setShowModal(true);
  }, []);

  const handleEdit = useCallback((employee: Employee) => {
    setEditingEmployee(employee);
    setShowModal(true);
  }, []);

  const handleSubmit = useCallback(async (data: CreateEmployeeDTO) => {
    if (editingEmployee) {
      await updateEmployee(editingEmployee.employee_id, data);
    } else {
      await createEmployee(data);
    }
  }, [editingEmployee, createEmployee, updateEmployee]);

  const handleDeactivate = useCallback(async (id: number) => {
    if (confirm('¿Estás seguro de desactivar este empleado?')) {
      await deactivateEmployee(id);
    }
  }, [deactivateEmployee]);

  const handleGenerateAccess = useCallback(async (employee: Employee) => {
    // Si tiene expediente, generar directamente
    if (employee.expediente_tac) {
      if (confirm(`¿Generar acceso para ${employee.full_name}?`)) {
        await generateCredentials({ employee_ids: [employee.employee_id] });
      }
    } else {
      // Si no tiene expediente (supervisor), mostrar modal para username
      setCredentialTarget(employee);
      setCustomUsername('');
      setShowCredentialModal(true);
    }
  }, [generateCredentials]);

  const handleGenerateSingleCredential = useCallback(async () => {
    if (!credentialTarget || !customUsername.trim()) return;
    
    setGeneratingCredential(true);
    try {
      const response = await employeeApi.generateSingleCredential({
        employee_id: credentialTarget.employee_id,
        custom_username: customUsername.trim().toLowerCase()
      });

      if (response.success) {
        showSuccess(`Credencial generada: Usuario "${response.data?.username}"`);
        setShowCredentialModal(false);
        setCredentialTarget(null);
        setCustomUsername('');
        refresh();
      } else {
        setError(response.error || 'Error al generar credencial');
      }
    } catch {
      setError('Error de conexión');
    } finally {
      setGeneratingCredential(false);
    }
  }, [credentialTarget, customUsername, showSuccess, refresh]);

  const handleFiltersChange = useCallback((newFilters: EmployeeFilters) => {
    setFilters(newFilters);
  }, [setFilters]);

  const handleDivisionChange = useCallback((division: string) => {
    loadAreas(division);
  }, [loadAreas]);

  const tabs = [
    { id: 'list' as TabType, label: 'Lista', icon: Users },
    { id: 'upload' as TabType, label: 'Carga Masiva', icon: Upload },
    { id: 'credentials' as TabType, label: 'Credenciales', icon: Key },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                <Users size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Gestión de Empleados</h1>
                <p className="text-slate-300 text-sm">Administra técnicos y supervisores</p>
              </div>
            </div>
            {activeTab === 'list' && (
              <button
                onClick={handleCreate}
                className="flex items-center gap-2 px-4 py-2 bg-white text-slate-900 rounded-xl font-medium hover:bg-slate-100 transition-colors"
              >
                <Plus size={18} />
                Nuevo Empleado
              </button>
            )}
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mt-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-white text-slate-900'
                    : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
        {/* Stats - Solo en lista */}
        {activeTab === 'list' && stats && (
          <EmployeeStatsSection stats={stats} />
        )}

        {/* Tab Content */}
        {activeTab === 'list' && (
          <>
            <EmployeeFiltersSection
              filters={filters}
              supervisors={supervisors}
              divisions={divisions}
              areas={areas}
              onFiltersChange={handleFiltersChange}
              onDivisionChange={handleDivisionChange}
            />
            <EmployeeListSection
              employees={employees}
              pagination={pagination}
              loading={loading}
              onEdit={handleEdit}
              onDeactivate={handleDeactivate}
              onGenerateAccess={handleGenerateAccess}
              onPageChange={setPage}
            />
          </>
        )}

        {activeTab === 'upload' && (
          <EmployeeUploadSection
            onUpload={uploadEmployees}
            onSuccess={() => {
              refresh();
              showSuccess('Carga completada');
            }}
          />
        )}

        {activeTab === 'credentials' && (
          <CredentialsSection
            supervisors={supervisors}
            divisions={divisions}
            onGenerate={generateCredentials} isSubmitting={false}          />
        )}
      </div>

      {/* Modal Form */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-100">
              <h2 className="text-xl font-bold text-slate-900">
                {editingEmployee ? 'Editar Empleado' : 'Nuevo Empleado'}
              </h2>
            </div>
            <EmployeeFormSection
              initial={editingEmployee}
              supervisors={supervisors}
              divisions={divisions}
              areas={areas}
              onSubmit={handleSubmit}
              onCancel={() => {
                setShowModal(false);
                setEditingEmployee(null);
              }}
              onDivisionChange={handleDivisionChange}
              isSubmitting={isSubmitting}
            />
          </div>
        </div>
      )}

      {/* Alerts */}
      {error && (
        <div className="fixed bottom-6 right-6 z-50 bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-xl shadow-lg flex items-center gap-3">
          <span>{error}</span>
          <button onClick={() => setError('')} className="text-rose-500 hover:text-rose-700">✕</button>
        </div>
      )}

      {successMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded-xl shadow-lg">
          {successMessage}
        </div>
      )}

      {/* Modal para generar credencial con username personalizado */}
      {showCredentialModal && credentialTarget && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-violet-50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-violet-100 rounded-xl flex items-center justify-center">
                  <Key size={20} className="text-violet-600" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Generar Acceso</h2>
                  <p className="text-sm text-slate-500">Supervisor sin expediente</p>
                </div>
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="bg-slate-50 rounded-xl p-4">
                <p className="font-medium text-slate-900">{credentialTarget.full_name}</p>
                <p className="text-sm text-slate-500">{credentialTarget.division || 'Sin división'}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Nombre de usuario *
                </label>
                <input
                  type="text"
                  value={customUsername}
                  onChange={(e) => setCustomUsername(e.target.value.replace(/\s/g, '').toLowerCase())}
                  placeholder="Ej: simon.cruz"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
                  autoFocus
                />
                <p className="text-xs text-slate-500 mt-1">
                  Mínimo 3 caracteres, sin espacios. La contraseña será igual al usuario.
                </p>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
                <p className="text-sm text-amber-700">
                  <strong>Nota:</strong> Este supervisor no tiene expediente TAC. 
                  Deberás asignar un nombre de usuario manualmente.
                </p>
              </div>
            </div>

            <div className="p-6 border-t border-slate-100 flex gap-3">
              <button
                onClick={() => {
                  setShowCredentialModal(false);
                  setCredentialTarget(null);
                  setCustomUsername('');
                }}
                disabled={generatingCredential}
                className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl font-medium hover:bg-slate-200 transition-colors disabled:opacity-50"
              >
                Cancelar
              </button>
              <button
                onClick={handleGenerateSingleCredential}
                disabled={generatingCredential || customUsername.length < 3}
                className="flex-1 px-4 py-2.5 bg-violet-600 text-white rounded-xl font-medium hover:bg-violet-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {generatingCredential && <Loader2 size={16} className="animate-spin" />}
                Generar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeesPage;