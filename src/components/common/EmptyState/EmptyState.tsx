import type { ReactNode } from 'react';
import { Button } from '../../ui';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

/**
 * Empty state component for when there's no data to display
 * @example
 * <EmptyState
 *   icon={<FileText className="w-6 h-6" />}
 *   title="No files uploaded"
 *   description="Upload your first file to get started"
 *   action={{ label: "Upload File", onClick: () => {} }}
 * />
 */
export const EmptyState = ({
  icon,
  title,
  description,
  action,
  className = '',
}: EmptyStateProps) => {
  return (
    <div className={`text-center py-12 ${className}`}>
      <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-100 rounded-full mb-4 text-slate-400">
        {icon}
      </div>
      
      <h3 className="text-base font-semibold text-slate-900 mb-2">
        {title}
      </h3>
      
      {description && (
        <p className="text-sm text-slate-600 max-w-sm mx-auto mb-6">
          {description}
        </p>
      )}
      
      {action && (
        <Button
          variant="primary"
          size="md"
          onClick={action.onClick}
        >
          {action.label}
        </Button>
      )}
    </div>
  );
};
