'use client';

import { Card, CardContent, CardHeader, CardTitle, Button, Badge, EmptyState } from '@fmh/ui';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@fmh/ui';
import { Plus } from 'lucide-react';

/**
 * Admin Users Management page.
 * Sample feature demonstrating the full vertical slice pattern on the frontend.
 */
export default function UsersPage() {
  // Placeholder data – will be replaced with actual API calls
  const users = [
    { id: '1', fullName: 'John Doe', email: 'john@example.com', roles: ['Patient'], isActive: true },
    { id: '2', fullName: 'Jane Smith', email: 'jane@example.com', roles: ['Doctor'], isActive: true },
    { id: '3', fullName: 'Bob Johnson', email: 'bob@example.com', roles: ['Admin'], isActive: false },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">User Management</h1>
          <p className="page-description">Manage system users and their roles.</p>
        </div>
        <Button size="sm">
          <Plus className="mr-2 h-4 w-4" />
          Add User
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.fullName}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    {user.roles.map((role) => (
                      <Badge key={role} variant="primary" className="mr-1">
                        {role}
                      </Badge>
                    ))}
                  </TableCell>
                  <TableCell>
                    <Badge variant={user.isActive ? 'success' : 'danger'}>
                      {user.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">
                      Edit
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
