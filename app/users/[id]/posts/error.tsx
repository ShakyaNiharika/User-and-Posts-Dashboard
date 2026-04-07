'use client';

import Link from 'next/link';

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function PostsError({ error, reset }: ErrorPageProps) {
  return (
    <div className="page-content">
      <div className="page-header">
        <nav className="breadcrumb">
          <span>Dashboard</span>
          <span className="breadcrumb-sep">›</span>
          <Link href="/users" className="breadcrumb-link">
            User Management
          </Link>
          <span className="breadcrumb-sep">›</span>
          <span className="breadcrumb-current">Posts</span>
        </nav>
      </div>
      <div className="page-body">
        <div className="error-card">
          <h2 className="error-title">Failed to load posts</h2>
          <p className="error-message">{error.message}</p>
          <div className="error-actions">
            <button className="btn-add" onClick={reset}>
              Try Again
            </button>
            <Link href="/users" className="btn-back">
              ← Back to Users
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
