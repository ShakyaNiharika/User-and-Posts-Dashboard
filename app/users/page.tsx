import { User } from '@/types';
import UserTable from '@/components/UserTable';

export const metadata = {
  title: 'User Management | User & Posts Dashboard',
  description: 'View and manage all users from the JSONPlaceholder API.',
};

async function getUsers(): Promise<User[]> {
  const res = await fetch('https://jsonplaceholder.typicode.com/users', {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Failed to fetch users');
  return res.json();
}

export default async function UsersPage() {
  const users = await getUsers();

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
        <div className="card">
          <div className="card-header">
            <h1 className="card-title">User Management</h1>
            <button className="btn-add">+ Add New User</button>
          </div>

          <UserTable users={users} />
        </div>
      </div>
    </div>
  );
}
