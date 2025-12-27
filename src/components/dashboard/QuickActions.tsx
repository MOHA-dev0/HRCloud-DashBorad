import { Button } from '@/components/ui/button';
import {
  UserPlus,
  FileSpreadsheet,
  Calendar,
  MessageSquare,
  Download,
  Send,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const quickActions = [
  { icon: UserPlus, label: 'Add Employee', color: 'text-primary' },
  { icon: FileSpreadsheet, label: 'Run Payroll', color: 'text-success' },
  { icon: Calendar, label: 'Schedule Review', color: 'text-warning' },
  { icon: MessageSquare, label: 'Send Announcement', color: 'text-accent' },
  { icon: Download, label: 'Export Report', color: 'text-muted-foreground' },
  { icon: Send, label: 'Bulk Email', color: 'text-primary' },
];

export function QuickActions() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      {quickActions.map((action, index) => {
        const Icon = action.icon;
        return (
          <Button
            key={index}
            variant="outline"
            className="h-auto py-4 flex flex-col items-center gap-2 hover:bg-muted/50 hover:border-primary/30 transition-all duration-200"
          >
            <Icon className={cn('w-5 h-5', action.color)} />
            <span className="text-xs font-medium">{action.label}</span>
          </Button>
        );
      })}
    </div>
  );
}
