import { CheckCircle2, XCircle, AlertCircle, Database, Clock } from 'lucide-react';
import { Card, CardHeader, MetricCard } from '../../../../components/ui';
import { Badge } from '../../../../components/ui';
import type { UploadResult, LogEntry } from '../../../../features/upload/types/upload.types';

interface ResultsSectionProps {
  result: UploadResult;
}

/**
 * Displays upload results with statistics and processing logs
 */
export const ResultsSection = ({ result }: ResultsSectionProps) => {
  const successRate = result.totalRecords > 0
    ? Math.round((result.successful / result.totalRecords) * 100)
    : 0;

  return (
    <section className="space-y-6">
      <Card>
        <CardHeader 
          title="Resultado de Importación" 
          subtitle={`Archivo: ${result.filename}`}
        />
        
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            label="Total de Registros"
            value={result.totalRecords}
            icon={<Database className="w-5 h-5" />}
            variant="default"
          />
          
          <MetricCard
            label="Exitosos"
            value={result.successful}
            icon={<CheckCircle2 className="w-5 h-5" />}
            variant="default"
            change={{
              value: `${successRate}%`,
              isPositive: successRate >= 80
            }}
          />
          
          <MetricCard
            label="Fallidos"
            value={result.failed}
            icon={<XCircle className="w-5 h-5" />}
            variant="default"
          />
          
          <MetricCard
            label="Duplicados"
            value={result.duplicates}
            icon={<AlertCircle className="w-5 h-5" />}
            variant="default"
          />
        </div>

        {/* Processing Info */}
        <div className="mt-6 flex items-center gap-2 text-sm text-slate-600">
          <Clock className="w-4 h-4" />
          <span>Tiempo de procesamiento: {result.processingTime}ms</span>
        </div>
      </Card>

      {/* Processing Logs */}
      {result.logs && result.logs.length > 0 && (
        <Card>
          <CardHeader title="Registro de Procesamiento" />
          <div className="space-y-2">
            {result.logs.map((log, index) => (
              <ProcessingLogItem key={index} log={log} />
            ))}
          </div>
        </Card>
      )}
    </section>
  );
};

interface ProcessingLogItemProps {
  log: LogEntry;
}

const ProcessingLogItem = ({ log }: ProcessingLogItemProps) => {
  const variantMap = {
    success: 'success' as const,
    error: 'error' as const,
    warning: 'warning' as const,
    info: 'info' as const,
  };

  const time = new Date(log.timestamp).toLocaleTimeString('es-MX', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50">
      <Badge variant={variantMap[log.type]} size="sm">
        {log.type.toUpperCase()}
      </Badge>
      <span className="text-sm text-slate-700 flex-1">{log.message}</span>
      <span className="text-xs text-slate-500">{time}</span>
    </div>
  );
};