export default function UsersLoading() {
  return (
    <div className="page-content">
      <div className="page-header">
        <nav className="breadcrumb">
          <span>Dashboard</span>
          <span className="breadcrumb-sep">›</span>
          <span className="breadcrumb-current">User Management</span>
        </nav>
      </div>
      <div className="page-body">
        <div className="card">
          <div className="card-header">
            <div className="skeleton skeleton-title" />
            <div className="skeleton skeleton-btn" />
          </div>
          <div className="skeleton-rows">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="skeleton-row">
                <div className="skeleton skeleton-cell" />
                <div className="skeleton skeleton-cell" />
                <div className="skeleton skeleton-cell" />
                <div className="skeleton skeleton-cell-sm" />
                <div className="skeleton skeleton-cell-sm" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
