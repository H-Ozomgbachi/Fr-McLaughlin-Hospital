import { EmptyState } from '@fmh/ui';

export default function AppointmentsPage() {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Appointments</h1>
        <p className="page-description">View and manage your upcoming appointments.</p>
      </div>
      <EmptyState
        title="No appointments"
        description="You don't have any appointments scheduled. Book one to get started."
        action={{ label: 'Book Appointment', onClick: () => {} }}
      />
    </div>
  );
}
