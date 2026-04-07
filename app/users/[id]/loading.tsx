export default function UserPostsLoading() {
  return (
    <div className="page-content">
      <div className="page-header">
        <nav className="breadcrumb">
          <span>Dashboard</span>
          <span className="breadcrumb-sep">›</span>
          <span>User Management</span>
          <span className="breadcrumb-sep">›</span>
          <span className="breadcrumb-current">Loading...</span>
        </nav>
      </div>
      <div className="page-body">
        <div className="user-info-bar">
          <div>
            <div className="skeleton skeleton-title" />
            <div className="skeleton skeleton-sub" />
          </div>
          <div className="skeleton skeleton-btn" />
        </div>
        <div className="posts-grid">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="post-card">
              <div className="skeleton skeleton-id" />
              <div className="skeleton skeleton-title" />
              <div className="skeleton skeleton-line" />
              <div className="skeleton skeleton-line skeleton-line-short" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
