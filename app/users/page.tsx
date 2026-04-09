import { User } from '@/types';
import UsersSection from '@/components/UsersSection';

export const metadata = {
  title: 'User Management | User & Posts Dashboard',
  description: 'View and manage all users from the JSONPlaceholder API.',
};

export default async function UsersPage() {
  return (
    <div className="page-content">
      <div className="page-header">
        <nav className="breadcrumb">
          <span>Dashboard</span>
          <span className="breadcrumb-sep">›</span>
          <span className="breadcrumb-current">User Management</span>
        </nav>
        <div className="page-header-right">
          <span className="avatar-badge">
            <span>Development User</span>
            <div className="avatar-circle">👤</div>
          </span>
        </div>
      </div>

      <div className="page-body">
         <UsersSection />
      </div>
    </div>
  );
}
