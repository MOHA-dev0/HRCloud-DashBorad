import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { recentActivities, Activity } from '@/lib/mock-data';
import {
  UserPlus,
  Calendar,
  TrendingUp,
  ClipboardCheck,
  Package,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const activityIcons = {
  hire: UserPlus,
  leave: Calendar,
  promotion: TrendingUp,
  review: ClipboardCheck,
  request: Package,
};

const activityColors = {
  hire: 'text-success bg-success/10',
  leave: 'text-warning bg-warning/10',
  promotion: 'text-primary bg-primary/10',
  review: 'text-accent bg-accent/10',
  request: 'text-muted-foreground bg-muted',
};

export function ActivityFeed() {
  return (
    <div className="space-y-4">
      {recentActivities.map((activity, index) => {
        const Icon = activityIcons[activity.type];
        const colorClass = activityColors[activity.type];

        return (
          <div
            key={activity.id}
            className={cn(
              'flex gap-4 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors animate-in opacity-0',
              `stagger-${index + 1}`
            )}
            style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
          >
            <div className={cn('flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center', colorClass)}>
              <Icon className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <p className="font-medium text-foreground">{activity.title}</p>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {activity.description}
              </p>
              <div className="flex items-center gap-3 mt-2">
                {activity.avatar ? (
                  <div className="flex items-center gap-2">
                    <Avatar className="w-5 h-5">
                      <AvatarImage src={activity.avatar} />
                      <AvatarFallback className="text-[10px]">
                        {activity.user.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-muted-foreground">{activity.user}</span>
                  </div>
                ) : (
                  <span className="text-xs text-muted-foreground">{activity.user}</span>
                )}
                <span className="text-xs text-muted-foreground/60">•</span>
                <span className="text-xs text-muted-foreground/60">{activity.timestamp}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
