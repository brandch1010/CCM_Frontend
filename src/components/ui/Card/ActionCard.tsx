import type { ReactNode } from 'react';
import { Card } from './Card';
import { ArrowRight } from 'lucide-react';

interface ActionCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  onClick: () => void;
  badge?: string | number;
  variant?: 'default' | 'primary';
  className?: string;
}

/**
 * Interactive card for actions with icon, title, and description
 * @example
 * <ActionCard
 *   title="Upload Files"
 *   description="Import clients from TXT file"
 *   icon={<Upload />}
 *   onClick={() => {}}
 *   badge={3}
 * />
 */
export const ActionCard = ({
  title,
  description,
  icon,
  onClick,
  badge,
  variant = 'default',
  className = '',
}: ActionCardProps) => {
  const isPrimary = variant === 'primary';

  return (
    <Card
      variant={isPrimary ? 'bordered' : 'default'}
      padding="md"
      hover
      className={`cursor-pointer group ${className}`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`
          p-3 rounded-xl transition-colors
          ${isPrimary 
            ? 'bg-slate-900 text-white group-hover:bg-slate-800' 
            : 'bg-slate-100 text-slate-700 group-hover:bg-slate-900 group-hover:text-white'
          }
        `}>
          {icon}
        </div>
        {badge !== undefined && (
          <span className="px-2.5 py-1 bg-sky-100 text-sky-700 text-xs font-semibold rounded-full">
            {badge}
          </span>
        )}
      </div>
      
      <h3 className="text-base font-semibold text-slate-900 mb-2 flex items-center justify-between">
        {title}
        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-slate-900 group-hover:translate-x-1 transition-all" />
      </h3>
      
      <p className="text-sm text-slate-600">
        {description}
      </p>
    </Card>
  );
};
