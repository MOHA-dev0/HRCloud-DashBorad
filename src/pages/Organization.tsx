import { TopBar } from '@/components/layout/TopBar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Building2,
  Users,
  ChevronRight,
  Plus,
  Settings,
  MoreHorizontal,
} from 'lucide-react';
import { departmentData } from '@/lib/mock-data';

const departments = [
  {
    id: 1,
    name: 'Engineering',
    head: { name: 'Emily Rodriguez', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face' },
    employees: 425,
    teams: 12,
    budget: '$8.5M',
    color: 'bg-primary',
  },
  {
    id: 2,
    name: 'Marketing',
    head: { name: 'James Wilson', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face' },
    employees: 180,
    teams: 6,
    budget: '$3.2M',
    color: 'bg-accent',
  },
  {
    id: 3,
    name: 'Sales',
    head: { name: 'Marcus Lee', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face' },
    employees: 290,
    teams: 8,
    budget: '$4.1M',
    color: 'bg-success',
  },
  {
    id: 4,
    name: 'Finance',
    head: { name: 'Robert Brown', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face' },
    employees: 85,
    teams: 4,
    budget: '$1.8M',
    color: 'bg-warning',
  },
  {
    id: 5,
    name: 'Human Resources',
    head: { name: 'Lisa Anderson', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face' },
    employees: 45,
    teams: 3,
    budget: '$950K',
    color: 'bg-destructive',
  },
  {
    id: 6,
    name: 'Operations',
    head: { name: 'David Kim', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face' },
    employees: 150,
    teams: 5,
    budget: '$2.4M',
    color: 'bg-chart-4',
  },
];

export default function Organization() {
  return (
    <div className="min-h-screen bg-background">
      <TopBar
        title="Organization"
        subtitle="Manage departments, teams, and organizational structure."
      />

      <div className="p-6 space-y-6">
        {/* Header Actions */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Departments</h2>
            <p className="text-sm text-muted-foreground">
              {departments.length} departments across the organization
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4 mr-2" />
              Configure
            </Button>
            <Button size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Department
            </Button>
          </div>
        </div>

        {/* Department Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {departments.map((dept) => (
            <Card
              key={dept.id}
              className="hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 cursor-pointer group"
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg ${dept.color} flex items-center justify-center`}>
                      <Building2 className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{dept.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{dept.teams} teams</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Department Head */}
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={dept.head.avatar} />
                    <AvatarFallback>{dept.head.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{dept.head.name}</p>
                    <p className="text-xs text-muted-foreground">Department Head</p>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-2xl font-bold">{dept.employees}</p>
                    <p className="text-xs text-muted-foreground">Employees</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{dept.budget}</p>
                    <p className="text-xs text-muted-foreground">Budget</p>
                  </div>
                </div>

                {/* View Details */}
                <Button variant="ghost" className="w-full justify-between group-hover:bg-muted">
                  View Details
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Org Chart Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle>Organization Chart</CardTitle>
            <CardDescription>
              Visual representation of your company structure
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-96 flex items-center justify-center border-2 border-dashed border-border rounded-lg bg-muted/20">
              <div className="text-center">
                <Building2 className="w-12 h-12 mx-auto text-muted-foreground/50 mb-4" />
                <p className="text-muted-foreground">
                  Interactive organization chart coming soon
                </p>
                <p className="text-sm text-muted-foreground/60 mt-1">
                  View and manage reporting relationships visually
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
