import { TopBar } from '@/components/layout/TopBar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar } from '@/components/ui/calendar';
import {
  Calendar as CalendarIcon,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Download,
  Plus,
  ChevronRight,
} from 'lucide-react';
import { leaveRequests } from '@/lib/mock-data';
import { useState } from 'react';

const leaveTypeColors = {
  vacation: 'bg-primary/10 text-primary border-primary/20',
  sick: 'bg-destructive/10 text-destructive border-destructive/20',
  personal: 'bg-warning/10 text-warning border-warning/20',
  maternity: 'bg-accent/10 text-accent border-accent/20',
};

const statusIcons = {
  pending: AlertCircle,
  approved: CheckCircle2,
  rejected: XCircle,
};

export default function Attendance() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <div className="min-h-screen bg-background">
      <TopBar
        title="Attendance & Leave"
        subtitle="Track attendance, manage leave requests, and view team availability."
      />

      <div className="p-6 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-2.5 rounded-lg bg-success/10 text-success">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-bold">1,198</p>
                <p className="text-sm text-muted-foreground">Present Today</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-2.5 rounded-lg bg-warning/10 text-warning">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-bold">49</p>
                <p className="text-sm text-muted-foreground">On Leave</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-2.5 rounded-lg bg-destructive/10 text-destructive">
                <XCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-bold">7</p>
                <p className="text-sm text-muted-foreground">Absent</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-bold">12</p>
                <p className="text-sm text-muted-foreground">Pending Requests</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarIcon className="w-5 h-5" />
                Attendance Calendar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md pointer-events-auto"
              />
            </CardContent>
          </Card>

          {/* Leave Requests */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Leave Requests</CardTitle>
                <CardDescription>Review and manage leave applications</CardDescription>
              </div>
              <Button size="sm">
                <Plus className="w-4 h-4 mr-2" />
                New Request
              </Button>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="pending">
                <TabsList className="mb-4">
                  <TabsTrigger value="pending">
                    Pending
                    <Badge variant="secondary" className="ml-2">3</Badge>
                  </TabsTrigger>
                  <TabsTrigger value="approved">Approved</TabsTrigger>
                  <TabsTrigger value="rejected">Rejected</TabsTrigger>
                </TabsList>

                <TabsContent value="pending" className="space-y-4">
                  {leaveRequests
                    .filter((req) => req.status === 'pending')
                    .map((request) => {
                      const StatusIcon = statusIcons[request.status];
                      return (
                        <div
                          key={request.id}
                          className="flex items-center gap-4 p-4 rounded-lg border border-border bg-card hover:bg-muted/50 transition-colors"
                        >
                          <Avatar className="w-10 h-10">
                            <AvatarFallback className="bg-primary/10 text-primary">
                              {request.employee.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <p className="font-medium">{request.employee}</p>
                              <Badge
                                variant="outline"
                                className={leaveTypeColors[request.type]}
                              >
                                {request.type}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {new Date(request.startDate).toLocaleDateString()} - {new Date(request.endDate).toLocaleDateString()}
                            </p>
                            <p className="text-sm text-muted-foreground mt-1">
                              {request.reason}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              Reject
                            </Button>
                            <Button size="sm" variant="default">
                              Approve
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                </TabsContent>

                <TabsContent value="approved" className="space-y-4">
                  {leaveRequests
                    .filter((req) => req.status === 'approved')
                    .map((request) => (
                      <div
                        key={request.id}
                        className="flex items-center gap-4 p-4 rounded-lg border border-border bg-card"
                      >
                        <Avatar className="w-10 h-10">
                          <AvatarFallback className="bg-success/10 text-success">
                            {request.employee.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-medium">{request.employee}</p>
                            <Badge variant="success">Approved</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {new Date(request.startDate).toLocaleDateString()} - {new Date(request.endDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    ))}
                </TabsContent>

                <TabsContent value="rejected">
                  <div className="text-center py-8 text-muted-foreground">
                    No rejected requests
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
