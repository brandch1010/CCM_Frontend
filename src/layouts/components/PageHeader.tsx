import type { ReactNode } from 'react';
import { Info, ChevronUp, ChevronDown } from 'lucide-react';
import { Button } from '../../components/ui';

interface PageHeaderProps {
  /** Título principal de la página */
  title: string;
  /** Subtítulo o descripción breve */
  subtitle?: string;
  /** Icono decorativo (se muestra en un círculo con gradiente) */
  icon?: ReactNode;
  /** Acción principal con botón expandible */
  action?: {
    label: string;
    onClick: () => void;
    isExpanded?: boolean;
  };
  /** Acciones adicionales personalizadas (botones, etc.) */
  actions?: ReactNode;
}

/**
 * Contenido del header de página
 * Diseñado para usarse dentro de PageLayout
 * 
 * @example
 * <PageHeader
 *   title="Importación de Clientes"
 *   subtitle="Carga masiva vía TXT"
 *   icon={<Upload className="text-white" size={24} />}
 *   action={{ 
 *     label: 'Formato requerido', 
 *     onClick: handleToggle,
 *     isExpanded: showHelp 
 *   }}
 * />
 */
export const PageHeader = ({ 
  title, 
  subtitle, 
  icon, 
  action,
  actions
}: PageHeaderProps) => {
  return (
    <div className="flex justify-between items-center">
      {/* Lado izquierdo: Icono + Título */}
      <div className="flex gap-4 items-center">
        {icon && (
          <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-rose-600 rounded-xl flex items-center justify-center shadow-sm">
            {icon}
          </div>
        )}
        <div>
          <h1 className="text-xl font-bold text-slate-900">{title}</h1>
          {subtitle && (
            <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>
          )}
        </div>
      </div>

      {/* Lado derecho: Acciones */}
      <div className="flex items-center gap-3">
        {actions}
        
        {action && (
          <Button
            variant="secondary"
            size="md"
            onClick={action.onClick}
            leftIcon={<Info className="w-4 h-4" />}
            rightIcon={
              action.isExpanded !== undefined ? (
                action.isExpanded ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )
              ) : undefined
            }
          >
            {action.label}
          </Button>
        )}
      </div>
    </div>
  );
};