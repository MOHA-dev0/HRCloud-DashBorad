// Mock data for the HR Management System

export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  avatar: string;
  department: string;
  position: string;
  status: 'active' | 'on-leave' | 'inactive';
  joinDate: string;
  salary: number;
  manager: string;
  phone: string;
  location: string;
}

export interface DashboardStats {
  totalEmployees: number;
  activeEmployees: number;
  onLeave: number;
  newHires: number;
  turnoverRate: number;
  avgSalary: number;
  openPositions: number;
  pendingRequests: number;
}

export interface Activity {
  id: string;
  type: 'hire' | 'leave' | 'promotion' | 'review' | 'request';
  title: string;
  description: string;
  timestamp: string;
  user: string;
  avatar: string;
}

export interface LeaveRequest {
  id: string;
  employee: string;
  type: 'vacation' | 'sick' | 'personal' | 'maternity';
  startDate: string;
  endDate: string;
  status: 'pending' | 'approved' | 'rejected';
  reason: string;
}

export const employees: Employee[] = [
  {
    id: '1',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@company.com',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    department: 'Engineering',
    position: 'Senior Software Engineer',
    status: 'active',
    joinDate: '2021-03-15',
    salary: 125000,
    manager: 'Michael Chen',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
  },
  {
    id: '2',
    firstName: 'Michael',
    lastName: 'Chen',
    email: 'michael.chen@company.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    department: 'Engineering',
    position: 'Engineering Manager',
    status: 'active',
    joinDate: '2019-08-22',
    salary: 165000,
    manager: 'Emily Rodriguez',
    phone: '+1 (555) 234-5678',
    location: 'San Francisco, CA',
  },
  {
    id: '3',
    firstName: 'Emily',
    lastName: 'Rodriguez',
    email: 'emily.rodriguez@company.com',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    department: 'Executive',
    position: 'VP of Engineering',
    status: 'active',
    joinDate: '2018-01-10',
    salary: 225000,
    manager: 'CEO',
    phone: '+1 (555) 345-6789',
    location: 'San Francisco, CA',
  },
  {
    id: '4',
    firstName: 'James',
    lastName: 'Wilson',
    email: 'james.wilson@company.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    department: 'Marketing',
    position: 'Marketing Director',
    status: 'on-leave',
    joinDate: '2020-05-18',
    salary: 145000,
    manager: 'Emily Rodriguez',
    phone: '+1 (555) 456-7890',
    location: 'New York, NY',
  },
  {
    id: '5',
    firstName: 'Lisa',
    lastName: 'Anderson',
    email: 'lisa.anderson@company.com',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
    department: 'Human Resources',
    position: 'HR Manager',
    status: 'active',
    joinDate: '2019-11-05',
    salary: 95000,
    manager: 'Emily Rodriguez',
    phone: '+1 (555) 567-8901',
    location: 'San Francisco, CA',
  },
  {
    id: '6',
    firstName: 'David',
    lastName: 'Kim',
    email: 'david.kim@company.com',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    department: 'Engineering',
    position: 'Frontend Developer',
    status: 'active',
    joinDate: '2022-02-28',
    salary: 105000,
    manager: 'Michael Chen',
    phone: '+1 (555) 678-9012',
    location: 'Austin, TX',
  },
  {
    id: '7',
    firstName: 'Amanda',
    lastName: 'Taylor',
    email: 'amanda.taylor@company.com',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    department: 'Finance',
    position: 'Financial Analyst',
    status: 'active',
    joinDate: '2021-07-12',
    salary: 85000,
    manager: 'Robert Brown',
    phone: '+1 (555) 789-0123',
    location: 'Chicago, IL',
  },
  {
    id: '8',
    firstName: 'Robert',
    lastName: 'Brown',
    email: 'robert.brown@company.com',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face',
    department: 'Finance',
    position: 'CFO',
    status: 'active',
    joinDate: '2017-04-03',
    salary: 275000,
    manager: 'CEO',
    phone: '+1 (555) 890-1234',
    location: 'San Francisco, CA',
  },
];

export const dashboardStats: DashboardStats = {
  totalEmployees: 1247,
  activeEmployees: 1198,
  onLeave: 49,
  newHires: 23,
  turnoverRate: 4.2,
  avgSalary: 94500,
  openPositions: 18,
  pendingRequests: 12,
};

export const recentActivities: Activity[] = [
  {
    id: '1',
    type: 'hire',
    title: 'New Employee Onboarded',
    description: 'Marcus Thompson joined the Engineering team as Senior DevOps Engineer',
    timestamp: '2 hours ago',
    user: 'Lisa Anderson',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
  },
  {
    id: '2',
    type: 'leave',
    title: 'Leave Request Approved',
    description: 'James Wilson\'s vacation request has been approved (Dec 20-27)',
    timestamp: '4 hours ago',
    user: 'HR System',
    avatar: '',
  },
  {
    id: '3',
    type: 'promotion',
    title: 'Promotion Announced',
    description: 'Sarah Johnson promoted to Lead Software Engineer',
    timestamp: '1 day ago',
    user: 'Michael Chen',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
  },
  {
    id: '4',
    type: 'review',
    title: 'Performance Review Completed',
    description: '15 Q4 performance reviews have been submitted',
    timestamp: '2 days ago',
    user: 'HR System',
    avatar: '',
  },
  {
    id: '5',
    type: 'request',
    title: 'Equipment Request',
    description: 'New MacBook Pro requested for Engineering team',
    timestamp: '3 days ago',
    user: 'David Kim',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
  },
];

export const leaveRequests: LeaveRequest[] = [
  {
    id: '1',
    employee: 'James Wilson',
    type: 'vacation',
    startDate: '2024-12-20',
    endDate: '2024-12-27',
    status: 'pending',
    reason: 'Family holiday vacation',
  },
  {
    id: '2',
    employee: 'David Kim',
    type: 'sick',
    startDate: '2024-12-18',
    endDate: '2024-12-19',
    status: 'approved',
    reason: 'Medical appointment',
  },
  {
    id: '3',
    employee: 'Amanda Taylor',
    type: 'personal',
    startDate: '2024-12-23',
    endDate: '2024-12-23',
    status: 'pending',
    reason: 'Personal matters',
  },
];

export const departmentData = [
  { name: 'Engineering', employees: 425, budget: 8500000 },
  { name: 'Marketing', employees: 180, budget: 3200000 },
  { name: 'Sales', employees: 290, budget: 4100000 },
  { name: 'Finance', employees: 85, budget: 1800000 },
  { name: 'HR', employees: 45, budget: 950000 },
  { name: 'Operations', employees: 150, budget: 2400000 },
  { name: 'Legal', employees: 32, budget: 1200000 },
  { name: 'Executive', employees: 40, budget: 3500000 },
];

export const monthlyHiringData = [
  { month: 'Jan', hires: 12, departures: 5 },
  { month: 'Feb', hires: 8, departures: 3 },
  { month: 'Mar', hires: 15, departures: 7 },
  { month: 'Apr', hires: 10, departures: 4 },
  { month: 'May', hires: 18, departures: 6 },
  { month: 'Jun', hires: 14, departures: 8 },
  { month: 'Jul', hires: 11, departures: 5 },
  { month: 'Aug', hires: 9, departures: 4 },
  { month: 'Sep', hires: 16, departures: 6 },
  { month: 'Oct', hires: 13, departures: 5 },
  { month: 'Nov', hires: 20, departures: 7 },
  { month: 'Dec', hires: 23, departures: 4 },
];

export const performanceData = [
  { category: 'Exceeds', count: 245, percentage: 20 },
  { category: 'Meets', count: 756, percentage: 61 },
  { category: 'Needs Improvement', count: 186, percentage: 15 },
  { category: 'New Hires', count: 60, percentage: 4 },
];
