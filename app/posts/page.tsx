import PostManagementClient from '@/components/PostManagementClient';

export const metadata = {
  title: 'Post Management | User & Posts Dashboard',
  description: 'Manage and add new posts.',
};

export default function PostsPage() {
  return (
    <div className="page-content">
      <div className="page-header">
        <nav className="breadcrumb">
          <span>Dashboard</span>
          <span className="breadcrumb-sep">›</span>
          <span className="breadcrumb-current">Post Management</span>
        </nav>
        <div className="page-header-right">
          <span className="avatar-badge">
            <span>Development User</span>
            <div className="avatar-circle">👤</div>
          </span>
        </div>
      </div>

      <div className="page-body">
         <PostManagementClient />
      </div>
    </div>
  );
}
