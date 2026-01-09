import { useState } from 'react';
import { Upload } from 'lucide-react';
import {PageLayout}   from '../../layouts/PageLayout';
import { PageHeader } from '../../layouts/components/PageHeader';
import { Alert } from '../../components/ui';
import { UploadSection } from './sections/UploadSection/UploadSection';
import { FormatHelpSection } from './sections/FormatHelpSection/FormatHelpSection';
import { ResultsSection } from './sections/ResultsSection/ResultsSection';
import { HistorySection } from './sections/HistorySection/HistorySection';
import { useUploadBatches } from './hooks/useUploadBatches';
import { useFileUpload } from './hooks/useFileUpload';

/**
 * Página principal para la funcionalidad de importación de clientes
 * Maneja importaciones masivas de archivos TXT con validación y procesamiento
 */
const UploadClientsPage = () => {
  const [showFormatHelp, setShowFormatHelp] = useState(false);

  const {
    batches,
    selectedBatch,
    loading,
    error,
    setError,
    setSelectedBatch,
    loadBatches,
  } = useUploadBatches();

  const { isProcessing, uploadResult, uploadFile } = useFileUpload(
    async (batchId) => {
      const updatedBatches = await loadBatches();
      const newBatch = updatedBatches.find((b) => b.batch_id === batchId);
      if (newBatch) setSelectedBatch(newBatch);
    },
    (errorMessage) => {
      setError(errorMessage);
    }
  );

  return (
    <PageLayout
      header={
        <PageHeader
          title="Importación de Clientes"
          subtitle="Carga masiva vía CSV"
          icon={<Upload className="text-white" size={24} />}
          action={{
            label: 'Formato requerido',
            onClick: () => setShowFormatHelp((prev) => !prev),
            isExpanded: showFormatHelp,
          }}
        />
      }
    >
      {/* Sección de ayuda de formato (colapsable) */}
      {showFormatHelp && <FormatHelpSection />}

      {/* Sección principal de carga */}
      <UploadSection
        onFileSelected={uploadFile}
        isProcessing={isProcessing}
      />

      {/* Resultados de la última carga */}
      {uploadResult && <ResultsSection result={uploadResult} />}

      {/* Historial de importaciones */}
      <HistorySection
        batches={batches}
        selectedBatch={selectedBatch}
        onSelectBatch={setSelectedBatch}
        loading={loading}
      />

      {/* Alert flotante para errores */}
      {error && (
        <div className="fixed bottom-6 right-6 z-50">
          <Alert variant="error" message={error} onClose={() => setError('')} />
        </div>
      )}
    </PageLayout>
  );
};

export default UploadClientsPage;