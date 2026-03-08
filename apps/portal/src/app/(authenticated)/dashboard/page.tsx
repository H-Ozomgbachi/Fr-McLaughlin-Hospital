import { Card, CardContent, CardHeader, CardTitle } from '@fmh/ui';
import { Calendar, FileText, MessageSquare, Activity } from 'lucide-react';

const stats = [
  { label: 'Upcoming Appointments', value: '2', icon: Calendar, color: 'text-primary-600 bg-primary-50' },
  { label: 'Medical Records', value: '15', icon: FileText, color: 'text-blue-600 bg-blue-50' },
  { label: 'Unread Messages', value: '3', icon: MessageSquare, color: 'text-green-600 bg-green-50' },
  { label: 'Active Prescriptions', value: '4', icon: Activity, color: 'text-secondary-600 bg-secondary-50' },
];

export default function DashboardPage() {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-description">Welcome to your patient portal overview.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardContent className="flex items-center gap-4 p-6">
                <div className={`rounded-lg p-3 ${stat.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-neutral-900">{stat.value}</p>
                  <p className="text-sm text-neutral-500">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Appointments</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-neutral-500">No recent appointments to display.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Messages</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-neutral-500">No recent messages to display.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
