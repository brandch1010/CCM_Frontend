import type { ReactNode } from 'react';
import { CheckCircle2, XCircle, AlertCircle, Info, X } from 'lucide-react';

type AlertVariant = 'success' | 'error' | 'warning' | 'info';

interface AlertProps {
  variant?: AlertVariant;
  message: string | ReactNode;
  onClose?: () => void;
  className?: string;
}

const variantStyles: Record<AlertVariant, {
  container: string;
  icon: ReactNode;
  iconBg: string;
}> = {
  success: {
    container: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    icon: <CheckCircle2 className="w-5 h-5" />,
    iconBg: 'bg-emerald-100 text-emerald-600',
  },
  error: {
    container: 'bg-rose-50 border-rose-200 text-rose-800',
    icon: <XCircle className="w-5 h-5" />,
    iconBg: 'bg-rose-100 text-rose-600',
  },
  warning: {
    container: 'bg-amber-50 border-amber-200 text-amber-800',
    icon: <AlertCircle className="w-5 h-5" />,
    iconBg: 'bg-amber-100 text-amber-600',
  },
  info: {
    container: 'bg-sky-50 border-sky-200 text-sky-800',
    icon: <Info className="w-5 h-5" />,
    iconBg: 'bg-sky-100 text-sky-600',
  },
};

/**
 * Alert component for displaying notifications and messages
 * @example
 * <Alert variant="success" message="Operation completed!" onClose={() => {}} />
 */
export const Alert = ({ 
  variant = 'info', 
  message, 
  onClose, 
  className = '' 
}: AlertProps) => {
  const styles = variantStyles[variant];

  return (
    <div 
      className={`
        flex items-start gap-3
        p-4 rounded-2xl border
        ${styles.container}
        ${className}
      `}
      role="alert"
    >
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${styles.iconBg}`}>
        {styles.icon}
      </div>
      
      <div className="flex-1 pt-0.5">
        <div className="text-sm font-medium">
          {message}
        </div>
      </div>

      {onClose && (
        <button
          onClick={onClose}
          className="flex-shrink-0 p-1 rounded-lg hover:bg-black/5 transition-colors"
          aria-label="Cerrar"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};
