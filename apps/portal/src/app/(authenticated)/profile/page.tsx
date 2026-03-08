import { EmptyState } from '@fmh/ui';

export default function ProfilePage() {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Profile</h1>
        <p className="page-description">Manage your personal information and preferences.</p>
      </div>
      <EmptyState
        title="Profile settings"
        description="Profile settings will be available once the backend is connected."
      />
    </div>
  );
}
