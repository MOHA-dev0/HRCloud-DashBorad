import { TopBar } from '@/components/layout/TopBar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Target,
  TrendingUp,
  Award,
  Star,
  ArrowRight,
  Calendar,
  BarChart2,
} from 'lucide-react';
import { performanceData } from '@/lib/mock-data';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const topPerformers = [
  { name: 'Sarah Johnson', department: 'Engineering', score: 98, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face' },
  { name: 'Michael Chen', department: 'Engineering', score: 96, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face' },
  { name: 'Emily Rodriguez', department: 'Executive', score: 95, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face' },
  { name: 'David Kim', department: 'Engineering', score: 94, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face' },
  { name: 'Lisa Anderson', department: 'HR', score: 93, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face' },
];

const COLORS = ['hsl(172, 66%, 50%)', 'hsl(239, 84%, 67%)', 'hsl(38, 92%, 50%)', 'hsl(215, 20%, 65%)'];

export default function Performance() {
  return (
    <div className="min-h-screen bg-background">
      <TopBar
        title="Performance Management"
        subtitle="Track KPIs, goals, and performance reviews across the organization."
      />

      <div className="p-6 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-2.5 rounded-lg bg-success/10 text-success">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-bold">81%</p>
                <p className="text-sm text-muted-foreground">Meets or Exceeds</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-bold">245</p>
                <p className="text-sm text-muted-foreground">Exceeds Expectations</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-2.5 rounded-lg bg-warning/10 text-warning">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-bold">15</p>
                <p className="text-sm text-muted-foreground">Reviews This Week</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-2.5 rounded-lg bg-accent/10 text-accent">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-bold">92%</p>
                <p className="text-sm text-muted-foreground">Goal Completion</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Performance Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Performance Distribution</CardTitle>
              <CardDescription>Q4 2024 review results</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-48 mb-6">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={performanceData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="count"
                    >
                      {performanceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: number, name: string, props: any) => [
                        `${value} employees (${props.payload.percentage}%)`,
                        props.payload.category,
                      ]}
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-3">
                {performanceData.map((item, index) => (
                  <div key={item.category} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: COLORS[index] }}
                      />
                      <span className="text-sm">{item.category}</span>
                    </div>
                    <span className="text-sm font-medium">{item.count} ({item.percentage}%)</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Top Performers */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-warning" />
                  Top Performers
                </CardTitle>
                <CardDescription>Highest rated employees this quarter</CardDescription>
              </div>
              <Button variant="outline" size="sm">
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topPerformers.map((performer, index) => (
                  <div
                    key={performer.name}
                    className="flex items-center gap-4 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-muted text-sm font-bold">
                      #{index + 1}
                    </div>
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={performer.avatar} />
                      <AvatarFallback>{performer.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-medium">{performer.name}</p>
                      <p className="text-sm text-muted-foreground">{performer.department}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-warning fill-warning" />
                      <span className="font-bold">{performer.score}</span>
                    </div>
                    <Progress value={performer.score} className="w-24 h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Goals Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Company Goals Progress</CardTitle>
            <CardDescription>Track organizational objectives and key results</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { title: 'Revenue Growth', target: '$50M', current: '$46M', progress: 92 },
                { title: 'Customer Satisfaction', target: '95%', current: '93%', progress: 98 },
                { title: 'Employee Engagement', target: '90%', current: '87%', progress: 97 },
                { title: 'Product Launches', target: '12', current: '11', progress: 92 },
              ].map((goal) => (
                <div key={goal.title} className="p-4 rounded-lg border border-border">
                  <div className="flex items-center justify-between mb-3">
                    <p className="font-medium text-sm">{goal.title}</p>
                    <Badge variant="outline">{goal.progress}%</Badge>
                  </div>
                  <Progress value={goal.progress} className="h-2 mb-3" />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Current: {goal.current}</span>
                    <span>Target: {goal.target}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
