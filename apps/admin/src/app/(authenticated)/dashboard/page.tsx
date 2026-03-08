import { Card, CardContent, CardHeader, CardTitle } from '@fmh/ui';
import { Users, Calendar, Building2, Activity } from 'lucide-react';

const stats = [
  { label: 'Total Users', value: '1,234', change: '+12%', icon: Users, color: 'text-primary-600 bg-primary-50' },
  { label: 'Appointments Today', value: '48', change: '+5%', icon: Calendar, color: 'text-blue-600 bg-blue-50' },
  { label: 'Departments', value: '12', change: '0%', icon: Building2, color: 'text-green-600 bg-green-50' },
  { label: 'Active Staff', value: '523', change: '+2%', icon: Activity, color: 'text-secondary-600 bg-secondary-50' },
];

export default function AdminDashboardPage() {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-description">Hospital administration overview.</p>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className={`rounded-lg p-2.5 ${stat.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-medium text-green-600">{stat.change}</span>
                </div>
                <div className="mt-4">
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
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-neutral-500">Activity feed will be displayed here.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-neutral-500">Admin quick actions will be available here.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
