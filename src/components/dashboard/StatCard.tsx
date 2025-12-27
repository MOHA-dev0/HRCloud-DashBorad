import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: {
    value: number;
    trend: 'up' | 'down';
  };
  icon: LucideIcon;
  iconColor?: string;
  description?: string;
  className?: string;
}

export function StatCard({
  title,
  value,
  change,
  icon: Icon,
  iconColor = 'text-primary',
  description,
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-0.5',
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <div className="flex items-baseline gap-2">
            <p className="text-3xl font-bold text-foreground">{value}</p>
            {change && (
              <span
                className={cn(
                  'text-sm font-medium',
                  change.trend === 'up' ? 'text-success' : 'text-destructive'
                )}
              >
                {change.trend === 'up' ? '+' : '-'}
                {Math.abs(change.value)}%
              </span>
            )}
          </div>
          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}
        </div>
        <div
          className={cn(
            'flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br',
            iconColor === 'text-primary' && 'from-primary/20 to-primary/5',
            iconColor === 'text-success' && 'from-success/20 to-success/5',
            iconColor === 'text-warning' && 'from-warning/20 to-warning/5',
            iconColor === 'text-accent' && 'from-accent/20 to-accent/5'
          )}
        >
          <Icon className={cn('h-6 w-6', iconColor)} />
        </div>
      </div>

      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/[0.02] pointer-events-none" />
    </div>
  );
}
