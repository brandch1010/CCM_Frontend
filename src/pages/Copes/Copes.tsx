/**
 * Página principal de gestión de COPEs
 * Centros de Trabajo - SGT
 */
import { useState, useEffect } from 'react';
import { Building2, Plus, Upload, List } from 'lucide-react';

// Hooks
import { useCopes } from './hooks/useCopes';
import { useCopeActions } from './hooks/useCopeActions';
import { useCopeUpload } from './hooks/useCopeUpload';

// Secciones
import { CopeListSection } from './sections/CopeListSection/CopeListSection';
import { CopeFiltersSection } from './sections/CopeFiltersSection/CopeFiltersSection';
import { CopeUploadSection } from './sections/CopeUploadSection/CopeUploadSection';
import { CopeFormSection } from './sections/CopeFormSection/CopeFormSection';

// Tipos
import type { Cope, CreateCopeDTO, CopeFilters, CopeResponse } from '../../features/copes/types/cope.types';

type ViewMode = 'list' | 'upload';

const CopesPage = () => {
  // Estado de UI
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [showModal, setShowModal] = useState(false);
  const [editingCope, setEditingCope] = useState<Cope | null>(null);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Hooks de datos
  const { 
    copes, 
    loading, 
    filters,
    catalogs,
    stats,
    setFilters,
    refresh 
  } = useCopes();

  // Hooks de acciones
  const { 
    isSubmitting, 
    createCope, 
    updateCope, 
    deleteCope,
    deactivateCope,
    activateCope
  } = useCopeActions(
    () => {
      refresh();
      setShowModal(false);
      setEditingCope(null);
      showSuccess('Operación exitosa');
    },
    (err) => setError(err)
  );

  // Hook de carga masiva
  const {
    isUploading,
    uploadResult,
    batches,
    uploadFile,
    loadBatches,
    downloadTemplate,
    clearResult
  } = useCopeUpload(
    () => {
      refresh();
      showSuccess('Archivo procesado correctamente');
    },
    (err) => setError(err)
  );

  // Cargar historial de batches al cambiar a vista de carga
  useEffect(() => {
    if (viewMode === 'upload') {
      loadBatches();
    }
  }, [viewMode, loadBatches]);

  // Helpers
  const showSuccess = (message: string) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  // Handlers
  const handleCreate = () => {
    setEditingCope(null);
    setShowModal(true);
  };

  const handleEdit = (cope: CopeResponse) => {
    setEditingCope(cope as any); // temporal, o mejor: fetch completo si necesitas todos los campos
    setShowModal(true);
  };

  const handleView = (cope: CopeResponse) => {
    handleEdit(cope);
  };

  const handleToggleStatus = async (cope: CopeResponse) => {
    if (cope.is_active) {
      await deactivateCope(cope.cope_id);
    } else {
      await activateCope(cope.cope_id);
    }
  };

  const handleSubmit = async (data: CreateCopeDTO) => {
    if (editingCope) {
      await updateCope(editingCope.cope_id, data);
    } else {
      await createCope(data);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('¿Estás seguro de eliminar este COPE permanentemente?')) {
      await deleteCope(id);
    }
  };

  const handleUpload = async (file: File) => {
    await uploadFile(file);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                <Building2 size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Gestión de COPEs</h1>
                <p className="text-slate-300 text-sm">
                  {stats ? `${stats.activos} activos de ${stats.total} centros de trabajo` : 'Centros de trabajo'}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              {/* Toggle de vista */}
              <div className="flex bg-slate-800 rounded-xl p-1">
                <button
                  onClick={() => setViewMode('list')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                    viewMode === 'list' 
                      ? 'bg-white text-slate-900' 
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <List size={16} />
                  Lista
                </button>
                <button
                  onClick={() => setViewMode('upload')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                    viewMode === 'upload' 
                      ? 'bg-white text-slate-900' 
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Upload size={16} />
                  Carga Masiva
                </button>
              </div>

              {/* Botón crear */}
              {viewMode === 'list' && (
                <button
                  onClick={handleCreate}
                  className="px-4 py-2.5 bg-white text-slate-900 rounded-xl hover:bg-slate-100 transition-colors font-medium flex items-center gap-2"
                >
                  <Plus size={18} />
                  Nuevo COPE
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Contenido */}
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {viewMode === 'list' ? (
          <>
            {/* Filtros */}
            <CopeFiltersSection
              filters={filters}
              catalogs={catalogs}
              onFiltersChange={setFilters}
            />

            {/* Lista */}
            <CopeListSection
              copes={copes}  // ← Cambia copeResponse por copes
              loading={loading}
              search={filters.search}
              filters={filters}
              onEdit={handleEdit}
              onView={handleView}
              onDelete={handleDelete}
              onToggleStatus={handleToggleStatus}
            />
          </>
        ) : (
          /* Carga masiva */
          <CopeUploadSection
            isUploading={isUploading}
            uploadResult={uploadResult}
            batches={batches}
            onUpload={handleUpload}
            onDownloadTemplate={downloadTemplate}
            onClearResult={clearResult}
          />
        )}
      </main>

      {/* Modal de formulario */}
      {showModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center">
            {/* Overlay */}
            <div 
              className="fixed inset-0 bg-slate-900/50 transition-opacity"
              onClick={() => {
                setShowModal(false);
                setEditingCope(null);
              }}
            />
            
            {/* Modal */}
            <div className="relative bg-white rounded-2xl shadow-xl max-w-2xl w-full mx-auto p-6 text-left">
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-slate-900">
                  {editingCope ? 'Editar COPE' : 'Nuevo COPE'}
                </h2>
                <p className="text-sm text-slate-500">
                  {editingCope 
                    ? 'Modifica los datos del centro de trabajo' 
                    : 'Ingresa los datos del nuevo centro de trabajo'
                  }
                </p>
              </div>

              <CopeFormSection
                initial={editingCope}
                catalogs={catalogs}
                onSubmit={handleSubmit}
                onCancel={() => {
                  setShowModal(false);
                  setEditingCope(null);
                }}
                isSubmitting={isSubmitting}
              />
            </div>
          </div>
        </div>
      )}

      {/* Alertas */}
      {error && (
        <div className="fixed bottom-6 right-6 z-50">
          <div className="flex items-center gap-3 px-4 py-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 shadow-lg">
            <span>{error}</span>
            <button 
              onClick={() => setError('')}
              className="text-rose-500 hover:text-rose-700 text-xl leading-none"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {successMessage && (
        <div className="fixed bottom-6 right-6 z-50">
          <div className="flex items-center gap-3 px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-700 shadow-lg">
            <span>{successMessage}</span>
            <button 
              onClick={() => setSuccessMessage('')}
              className="text-emerald-500 hover:text-emerald-700 text-xl leading-none"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CopesPage;
