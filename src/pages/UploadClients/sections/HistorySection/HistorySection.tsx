import { useState } from 'react';
import { FileText, Calendar, CheckCircle2, XCircle, Clock, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardHeader } from '../../../../components/ui';
import { Badge, Button } from '../../../../components/ui';
import { EmptyState } from '../../../../components/common';
import type { UploadBatch } from '../../../../features/upload/types/upload.types';
import { UPLOAD_STATUS_LABELS } from '../../../../utils/constants';

interface HistorySectionProps {
  batches: UploadBatch[];
  selectedBatch: UploadBatch | null;
  onSelectBatch: (batch: UploadBatch) => void;
  loading?: boolean;
}

const ITEMS_PER_PAGE = 3;

export const HistorySection = ({
  batches, 
  selectedBatch, 
  onSelectBatch,
  loading = false 
}: HistorySectionProps) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(batches.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentBatches = batches.slice(startIndex, endIndex);

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  if (loading) {
    return (
      <Card>
        <CardHeader title="Historial de Importaciones" />
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900"></div>
        </div>
      </Card>
    );
  }

  if (batches.length === 0) {
    return (
      <Card>
        <CardHeader title="Historial de Importaciones" />
        <EmptyState
          icon={<FileText className="w-6 h-6" />}
          title="No hay importaciones"
          description="Los archivos que importes aparecerán aquí"
        />
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader 
        title="Historial de Importaciones" 
        subtitle={`${batches.length} ${batches.length === 1 ? 'importación' : 'importaciones'}`}
      />
      
      <div className="space-y-2">
        {currentBatches.map((batch) => (
          <BatchItem
            key={batch.batch_id}
            batch={batch}
            isSelected={selectedBatch?.batch_id === batch.batch_id}
            onClick={() => onSelectBatch(batch)}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-200">
          <p className="text-sm text-slate-600">
            Página {currentPage} de {totalPages}
          </p>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={goToPreviousPage}
              disabled={currentPage === 1}
              leftIcon={<ChevronLeft size={16} />}
            >
              Anterior
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
              rightIcon={<ChevronRight size={16} />}
            >
              Siguiente
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
};

interface BatchItemProps {
  batch: UploadBatch;
  isSelected: boolean;
  onClick: () => void;
}

const BatchItem = ({ batch, isSelected, onClick }: BatchItemProps) => {
  const getStatusBadge = (status: UploadBatch['status']) => {
    const variantMap = {
      PROCESSING: 'info' as const,
      COMPLETED: 'success' as const,
      FAILED: 'error' as const,
      PARTIAL: 'warning' as const,
    };

    return (
      <Badge variant={variantMap[status]} size="sm">
        {UPLOAD_STATUS_LABELS[status]}
      </Badge>
    );
  };

  const formatDate = (dateString: string) => {
    try {
      // Quitamos la "Z" para que JavaScript NO la interprete como UTC
      const localDateStr = dateString.replace('Z', '');
      const date = new Date(localDateStr);

      if (isNaN(date.getTime())) {
        return 'Fecha inválida';
      }

      return date.toLocaleString('es-MX', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });
    } catch (error) {
      console.error('Error formateando fecha:', dateString, error);
      return 'Fecha inválida';
    }
  };

  return (
    <div
      onClick={onClick}
      className={`
        p-4 rounded-xl border-2 cursor-pointer
        transition-all duration-200
        ${isSelected 
          ? 'border-slate-900 bg-slate-50' 
          : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
        }
      `}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <div>
            <h4 className="font-semibold text-slate-900">{batch.filename}</h4>
            <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
              <Calendar className="w-3 h-3" />
              {formatDate(batch.upload_date)}
            </div>
          </div>
        </div>
        {getStatusBadge(batch.status)}
      </div>

      <div className="grid grid-cols-4 gap-4">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <div>
            <p className="text-xs text-slate-500">Exitosos</p>
            <p className="text-sm font-semibold text-slate-900">{batch.successful_records}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <XCircle className="w-4 h-4 text-rose-600" />
          <div>
            <p className="text-xs text-slate-500">Fallidos</p>
            <p className="text-sm font-semibold text-slate-900">{batch.failed_records}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-amber-600" />
          <div>
            <p className="text-xs text-slate-500">Duplicados</p>
            <p className="text-sm font-semibold text-slate-900">{batch.duplicate_records}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-sky-600" />
          <div>
            <p className="text-xs text-slate-500">Total</p>
            <p className="text-sm font-semibold text-slate-900">{batch.total_records}</p>
          </div>
        </div>
      </div>
    </div>
  );
};