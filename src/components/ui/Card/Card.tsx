import type { ReactNode, HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: 'default' | 'bordered' | 'elevated';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
}

const variantStyles = {
  default: 'bg-white border border-slate-200',
  bordered: 'bg-white border-2 border-slate-300',
  elevated: 'bg-white shadow-lg border border-slate-100',
};

const paddingStyles = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

/**
 * Reusable card container component
 * @example
 * <Card padding="lg" hover>
 *   <CardHeader title="Title" subtitle="Subtitle" />
 *   <CardContent>Content here</CardContent>
 * </Card>
 */
export const Card = ({
  children,
  variant = 'default',
  padding = 'md',
  hover = false,
  className = '',
  ...props
}: CardProps) => {
  const hoverStyles = hover ? 'transition-all duration-200 hover:shadow-xl' : '';

  return (
    <div
      className={`
        rounded-2xl
        ${variantStyles[variant]}
        ${paddingStyles[padding]}
        ${hoverStyles}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
};

interface CardHeaderProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  className?: string;
}

/**
 * Card header with title, optional subtitle and action
 */
export const CardHeader = ({ title, subtitle, action, className = '' }: CardHeaderProps) => {
  return (
    <div className={`flex items-center justify-between mb-6 ${className}`}>
      <div>
        <h2 className="text-xl font-bold text-slate-900">{title}</h2>
        {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
};

interface CardContentProps {
  children: ReactNode;
  className?: string;
}

/**
 * Card content wrapper
 */
export const CardContent = ({ children, className = '' }: CardContentProps) => {
  return <div className={className}>{children}</div>;
};

interface CardFooterProps {
  children: ReactNode;
  className?: string;
}

/**
 * Card footer with top border
 */
export const CardFooter = ({ children, className = '' }: CardFooterProps) => {
  return (
    <div className={`mt-6 pt-6 border-t border-slate-200 ${className}`}>
      {children}
    </div>
  );
};
