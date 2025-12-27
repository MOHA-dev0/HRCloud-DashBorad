import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { LucideIcon, ArrowRight, Sparkles } from 'lucide-react';

interface InsightCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  action?: string;
  onAction?: () => void;
  variant?: 'default' | 'warning' | 'success';
}

export function InsightCard({
  title,
  description,
  icon: Icon,
  action,
  onAction,
  variant = 'default',
}: InsightCardProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border p-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5',
        variant === 'default' && 'border-primary/20 bg-primary/5',
        variant === 'warning' && 'border-warning/20 bg-warning/5',
        variant === 'success' && 'border-success/20 bg-success/5'
      )}
    >
      <div className="flex gap-4">
        <div
          className={cn(
            'flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center',
            variant === 'default' && 'bg-primary/10 text-primary',
            variant === 'warning' && 'bg-warning/10 text-warning',
            variant === 'success' && 'bg-success/10 text-success'
          )}
        >
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              AI Insight
            </span>
          </div>
          <h4 className="font-semibold text-foreground mb-1">{title}</h4>
          <p className="text-sm text-muted-foreground">{description}</p>
          {action && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onAction}
              className={cn(
                'mt-3 -ml-2 group',
                variant === 'default' && 'text-primary hover:text-primary',
                variant === 'warning' && 'text-warning hover:text-warning',
                variant === 'success' && 'text-success hover:text-success'
              )}
            >
              {action}
              <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
