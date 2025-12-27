import { TopBar } from '@/components/layout/TopBar';
import { EmployeeTable } from '@/components/employees/EmployeeTable';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Users, UserCheck, UserMinus, Clock } from 'lucide-react';

const quickStats = [
  { icon: Users, label: 'Total', value: 1247, color: 'text-primary' },
  { icon: UserCheck, label: 'Active', value: 1198, color: 'text-success' },
  { icon: Clock, label: 'On Leave', value: 49, color: 'text-warning' },
  { icon: UserMinus, label: 'Inactive', value: 12, color: 'text-muted-foreground' },
];

export default function Employees() {
  return (
    <div className="min-h-screen bg-background">
      <TopBar
        title="Employee Management"
        subtitle="Manage your workforce, track employee data, and streamline HR operations."
      />

      <div className="p-6 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="bg-card/50">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className={`p-2.5 rounded-lg bg-muted ${stat.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Main Content */}
        <Tabs defaultValue="all" className="space-y-4">
          <div className="flex items-center justify-between">
            <TabsList>
              <TabsTrigger value="all">
                All Employees
                <Badge variant="secondary" className="ml-2">
                  1,247
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="new">
                New Hires
                <Badge variant="secondary" className="ml-2">
                  23
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="leaving">
                Offboarding
                <Badge variant="secondary" className="ml-2">
                  5
                </Badge>
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="all" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Employee Directory</CardTitle>
                <CardDescription>
                  Complete list of all employees with search and filter capabilities.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <EmployeeTable />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="new">
            <Card>
              <CardHeader>
                <CardTitle>New Hires</CardTitle>
                <CardDescription>
                  Employees who joined in the last 30 days.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <EmployeeTable />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="leaving">
            <Card>
              <CardHeader>
                <CardTitle>Offboarding</CardTitle>
                <CardDescription>
                  Employees in the offboarding process.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <EmployeeTable />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
