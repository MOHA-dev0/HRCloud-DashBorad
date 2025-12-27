import { TopBar } from '@/components/layout/TopBar';
import { StatCard } from '@/components/dashboard/StatCard';
import { ActivityFeed } from '@/components/dashboard/ActivityFeed';
import { DepartmentChart } from '@/components/dashboard/DepartmentChart';
import { HiringTrendChart } from '@/components/dashboard/HiringTrendChart';
import { InsightCard } from '@/components/dashboard/InsightCard';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { dashboardStats } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Users,
  UserCheck,
  UserMinus,
  UserPlus,
  TrendingDown,
  DollarSign,
  Briefcase,
  ClipboardList,
  AlertTriangle,
  Target,
  ArrowRight,
  Calendar,
} from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <TopBar
        title="Executive Dashboard"
        subtitle="Welcome back! Here's what's happening with your workforce."
      />

      <div className="p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Employees"
            value={dashboardStats.totalEmployees.toLocaleString()}
            change={{ value: 2.5, trend: 'up' }}
            icon={Users}
            iconColor="text-primary"
            description="vs last month"
          />
          <StatCard
            title="Active Employees"
            value={dashboardStats.activeEmployees.toLocaleString()}
            change={{ value: 1.2, trend: 'up' }}
            icon={UserCheck}
            iconColor="text-success"
            description={`${dashboardStats.onLeave} on leave`}
          />
          <StatCard
            title="New Hires (MTD)"
            value={dashboardStats.newHires}
            change={{ value: 15, trend: 'up' }}
            icon={UserPlus}
            iconColor="text-accent"
            description="This month"
          />
          <StatCard
            title="Turnover Rate"
            value={`${dashboardStats.turnoverRate}%`}
            change={{ value: 0.8, trend: 'down' }}
            icon={TrendingDown}
            iconColor="text-warning"
            description="Below industry avg"
          />
        </div>

        {/* Second Row Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Avg. Salary"
            value={`$${(dashboardStats.avgSalary / 1000).toFixed(0)}K`}
            icon={DollarSign}
            iconColor="text-success"
            description="Company average"
          />
          <StatCard
            title="Open Positions"
            value={dashboardStats.openPositions}
            icon={Briefcase}
            iconColor="text-primary"
            description="Actively hiring"
          />
          <StatCard
            title="Pending Requests"
            value={dashboardStats.pendingRequests}
            icon={ClipboardList}
            iconColor="text-warning"
            description="Require approval"
          />
          <StatCard
            title="Compliance Score"
            value="98%"
            icon={Target}
            iconColor="text-success"
            description="All policies met"
          />
        </div>

        {/* AI Insights Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <InsightCard
            icon={AlertTriangle}
            title="Retention Risk Detected"
            description="3 high-performing engineers show signs of disengagement based on activity patterns."
            action="View Analysis"
            variant="warning"
          />
          <InsightCard
            icon={Target}
            title="Performance Optimization"
            description="Marketing team exceeded Q4 targets by 23%. Consider recognition program."
            action="Create Recognition"
            variant="success"
          />
          <InsightCard
            icon={Calendar}
            title="Upcoming Reviews"
            description="15 performance reviews scheduled for next week. 3 managers haven't prepared."
            action="Send Reminders"
            variant="default"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Charts Section - Takes 2 columns */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hiring Trends Chart */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Hiring & Attrition Trends</CardTitle>
                  <CardDescription>Monthly comparison for the current year</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  Export Data
                </Button>
              </CardHeader>
              <CardContent>
                <HiringTrendChart />
              </CardContent>
            </Card>

            {/* Department Distribution */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Department Distribution</CardTitle>
                  <CardDescription>Employee count by department</CardDescription>
                </div>
                <Button variant="ghost" size="sm" className="text-primary">
                  View All <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </CardHeader>
              <CardContent>
                <DepartmentChart />
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common tasks and workflows</CardDescription>
              </CardHeader>
              <CardContent>
                <QuickActions />
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>Latest updates across the organization</CardDescription>
                </div>
                <Badge variant="secondary" className="font-normal">
                  Live
                </Badge>
              </CardHeader>
              <CardContent>
                <ActivityFeed />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
