import type { ReactNode } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: string | number;
  icon?: ReactNode;
  change?: {
    value: string | number;
    isPositive: boolean;
  };
  subtitle?: string;
  variant?: 'default' | 'primary';
  className?: string;
}

/**
 * Metric card for displaying KPIs and statistics
 * @example
 * <MetricCard
 *   label="Total Users"
 *   value="1,234"
 *   icon={<Users />}
 *   change={{ value: "+12%", isPositive: true }}
 * />
 */
export const MetricCard = ({
  label,
  value,
  icon,
  change,
  subtitle,
  variant = 'default',
  className = '',
}: MetricCardProps) => {
  const isPrimary = variant === 'primary';

  return (
    <div className={`
      bg-white rounded-2xl border p-5
      ${isPrimary ? 'border-slate-900 bg-slate-50' : 'border-slate-200'}
      ${className}
    `}>
      <div className="flex items-center justify-between mb-3">
        <div className={`
          w-10 h-10 rounded-xl flex items-center justify-center
          ${isPrimary ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'}
        `}>
          {icon}
        </div>
        
        {change && (
          <div className={`
            flex items-center gap-1 text-xs font-medium
            ${change.isPositive ? 'text-emerald-600' : 'text-rose-600'}
          `}>
            {change.isPositive ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            {change.value}
          </div>
        )}
      </div>

      <div className={`
        text-2xl font-bold mb-1
        ${isPrimary ? 'text-slate-900' : 'text-slate-900'}
      `}>
        {value}
      </div>

      <div className="text-sm text-slate-600">
        {label}
      </div>

      {subtitle && (
        <div className="text-xs text-slate-500 mt-2">
          {subtitle}
        </div>
      )}
    </div>
  );
};
