'use client';

import Link from 'next/link';

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function UsersError({ error, reset }: ErrorPageProps) {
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
        <div className="error-card">
          <h2 className="error-title">Failed to load users</h2>
          <p className="error-message">{error.message}</p>
          <div className="error-actions">
            <button className="btn-add" onClick={reset}>
              Try Again
            </button>
            <Link href="/" className="btn-back">
              Go Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
