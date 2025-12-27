import { TopBar } from '@/components/layout/TopBar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  DollarSign,
  TrendingUp,
  Calendar,
  Download,
  FileText,
  CreditCard,
  PieChart,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RePieChart, Pie, Cell } from 'recharts';

const payrollSummary = [
  { month: 'Jul', gross: 2850000, net: 2280000 },
  { month: 'Aug', gross: 2920000, net: 2336000 },
  { month: 'Sep', gross: 2890000, net: 2312000 },
  { month: 'Oct', gross: 2950000, net: 2360000 },
  { month: 'Nov', gross: 3020000, net: 2416000 },
  { month: 'Dec', gross: 3150000, net: 2520000 },
];

const compensationBreakdown = [
  { name: 'Base Salary', value: 65, color: 'hsl(239, 84%, 67%)' },
  { name: 'Bonuses', value: 15, color: 'hsl(172, 66%, 50%)' },
  { name: 'Benefits', value: 12, color: 'hsl(38, 92%, 50%)' },
  { name: 'Equity', value: 8, color: 'hsl(280, 65%, 60%)' },
];

export default function Payroll() {
  return (
    <div className="min-h-screen bg-background">
      <TopBar
        title="Payroll & Compensation"
        subtitle="Manage payroll processing, salary structures, and compensation analytics."
      />

      <div className="p-6 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Monthly Payroll</p>
                <DollarSign className="w-4 h-4 text-success" />
              </div>
              <p className="text-2xl font-bold">$3.15M</p>
              <div className="flex items-center gap-1 mt-1 text-sm text-success">
                <ArrowUpRight className="w-3 h-3" />
                <span>4.3% from last month</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Avg. Salary</p>
                <TrendingUp className="w-4 h-4 text-primary" />
              </div>
              <p className="text-2xl font-bold">$94,500</p>
              <div className="flex items-center gap-1 mt-1 text-sm text-success">
                <ArrowUpRight className="w-3 h-3" />
                <span>2.1% YoY increase</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Total Benefits</p>
                <CreditCard className="w-4 h-4 text-accent" />
              </div>
              <p className="text-2xl font-bold">$425K</p>
              <p className="text-sm text-muted-foreground mt-1">Monthly cost</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Next Payroll</p>
                <Calendar className="w-4 h-4 text-warning" />
              </div>
              <p className="text-2xl font-bold">Dec 31</p>
              <p className="text-sm text-muted-foreground mt-1">In 5 days</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Payroll Chart */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Payroll Trends</CardTitle>
                <CardDescription>Gross vs Net payroll over time</CardDescription>
              </div>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={payrollSummary}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                    <XAxis
                      dataKey="month"
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                      axisLine={{ stroke: 'hsl(var(--border))' }}
                    />
                    <YAxis
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                      axisLine={{ stroke: 'hsl(var(--border))' }}
                      tickFormatter={(value) => `$${(value / 1000000).toFixed(1)}M`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                      }}
                      formatter={(value: number) => [`$${(value / 1000000).toFixed(2)}M`, '']}
                    />
                    <Bar dataKey="gross" name="Gross" fill="hsl(239, 84%, 67%)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="net" name="Net" fill="hsl(172, 66%, 50%)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Compensation Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle>Compensation Mix</CardTitle>
              <CardDescription>Breakdown by type</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-48 mb-6">
                <ResponsiveContainer width="100%" height="100%">
                  <RePieChart>
                    <Pie
                      data={compensationBreakdown}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {compensationBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: number) => [`${value}%`, '']}
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                      }}
                    />
                  </RePieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-3">
                {compensationBreakdown.map((item) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm">{item.name}</span>
                    </div>
                    <span className="text-sm font-medium">{item.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Payroll Processing */}
        <Card>
          <CardHeader>
            <CardTitle>Current Payroll Cycle</CardTitle>
            <CardDescription>December 2024 processing status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Processing Progress</p>
                  <p className="text-sm text-muted-foreground">1,198 employees to be paid</p>
                </div>
                <Badge variant="warning">In Progress</Badge>
              </div>
              <Progress value={75} className="h-2" />
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 rounded-lg bg-muted/50">
                  <p className="text-sm text-muted-foreground">Data Collection</p>
                  <Badge variant="success" className="mt-2">Complete</Badge>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <p className="text-sm text-muted-foreground">Calculations</p>
                  <Badge variant="success" className="mt-2">Complete</Badge>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <p className="text-sm text-muted-foreground">Review</p>
                  <Badge variant="warning" className="mt-2">In Progress</Badge>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <p className="text-sm text-muted-foreground">Disbursement</p>
                  <Badge variant="secondary" className="mt-2">Pending</Badge>
                </div>
              </div>
              <div className="flex gap-3">
                <Button>
                  <FileText className="w-4 h-4 mr-2" />
                  Generate Payslips
                </Button>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Download Report
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
