export default function PostsLoading() {
  return (
    <div className="page-content">
      <div className="page-header">
        <nav className="breadcrumb">
          <span>Dashboard</span>
          <span className="breadcrumb-sep">›</span>
          <span>User Management</span>
          <span className="breadcrumb-sep">›</span>
          <span className="breadcrumb-current">Posts</span>
        </nav>
      </div>
      <div className="page-body">
        <div className="user-info-bar">
          <div>
            <div className="skeleton skeleton-title" style={{ width: 220 }} />
            <div className="skeleton skeleton-cell" style={{ marginTop: 8, width: 300 }} />
          </div>
          <div className="skeleton skeleton-btn" />
        </div>
        <div className="posts-grid">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="post-card">
              <div className="skeleton skeleton-cell-sm" style={{ marginBottom: 8 }} />
              <div className="skeleton skeleton-title" style={{ marginBottom: 10 }} />
              <div className="skeleton skeleton-cell" />
              <div className="skeleton skeleton-cell" style={{ marginTop: 6 }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
