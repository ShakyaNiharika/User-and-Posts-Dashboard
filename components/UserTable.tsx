'use client';

import { useState, useCallback, useMemo } from 'react';
import { User } from '@/types';

const PAGE_SIZE = 5;

interface UserTableProps {
  users: User[];
}

export default function UserTable({ users }: UserTableProps) {
  const [page, setPage] = useState(1);

  const totalPages = useMemo(
    () => Math.ceil(users.length / PAGE_SIZE),
    [users.length]
  );

  const paginated = useMemo(
    () => users.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [users, page]
  );

  const handlePrev = useCallback(
    () => setPage((p) => Math.max(1, p - 1)),
    []
  );

  const handleNext = useCallback(
    () => setPage((p) => Math.min(totalPages, p + 1)),
    [totalPages]
  );

  const handlePage = useCallback((p: number) => setPage(p), []);

  const start = (page - 1) * PAGE_SIZE + 1;
  const end = Math.min(page * PAGE_SIZE, users.length);

  return (
    <>
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>NAME</th>
              <th>EMAIL</th>
              <th>PHONE</th>
              <th>COMPANY</th>
              <th>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((user) => (
              <tr key={user.id}>
                <td className="td-name">{user.name}</td>
                <td className="td-email">{user.email}</td>
                <td className="td-phone">{user.phone}</td>
                <td>
                  <span className="company-badge">{user.company.name}</span>
                </td>
                <td>
                  <button
                    id={`view-posts-${user.id}`}
                    className="btn-view-posts"

                    title="Coming soon"
                  >
                    View Posts
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="table-footer">
        <span>
          Showing {start}–{end} of {users.length} entries
        </span>

        {totalPages > 1 && (
          <div className="pagination">
            <button
              className="page-btn"
              onClick={handlePrev}
              disabled={page === 1}
              aria-label="Previous page"
            >
              ‹
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                className={`page-btn ${page === p ? 'page-btn-active' : ''}`}
                onClick={() => handlePage(p)}
                aria-label={`Page ${p}`}
              >
                {p}
              </button>
            ))}

            <button
              className="page-btn"
              onClick={handleNext}
              disabled={page === totalPages}
              aria-label="Next page"
            >
              ›
            </button>
          </div>
        )}
      </div>
    </>
  );
}
