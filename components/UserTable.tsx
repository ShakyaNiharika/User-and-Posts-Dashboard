'use client';

import { useState, useCallback, useMemo } from 'react';
import Link from 'next/link';
import { User } from '@/types';

const PAGE_SIZE = 5;

interface UserTableProps {
  users: User[];
}

export default function UserTable({ users }: UserTableProps) {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const filteredUsers = useMemo(
    () =>
      users.filter(
        (u) =>
          u.name.toLowerCase().includes(search.toLowerCase()) ||
          u.email.toLowerCase().includes(search.toLowerCase())
      ),
    [users, search]
  );

  const totalPages = useMemo(
    () => Math.ceil(filteredUsers.length / PAGE_SIZE),
    [filteredUsers.length]
  );

  const paginatedUsers = useMemo(
    () => filteredUsers.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [filteredUsers, page]
  );

  const handleSearch = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setPage(1);
  }, []);

  const handlePage = useCallback((p: number) => setPage(p), []);
  const handlePrev = useCallback(() => setPage((p) => Math.max(1, p - 1)), []);
  const handleNext = useCallback(
    () => setPage((p) => Math.min(totalPages, p + 1)),
    [totalPages]
  );

  const start = filteredUsers.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const end = Math.min(page * PAGE_SIZE, filteredUsers.length);

  return (
    <>
      <div className="search-wrapper">
        <span className="search-icon">🔍</span>
        <input
          id="user-search"
          type="text"
          placeholder="Search by name or email..."
          className="search-input"
          value={search}
          onChange={handleSearch}
          aria-label="Search users"
        />
      </div>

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
            {paginatedUsers.length === 0 ? (
              <tr className="empty-row">
                <td colSpan={5}>No users match your search.</td>
              </tr>
            ) : (
              paginatedUsers.map((user) => (
                <tr key={user.id}>
                  <td className="td-name">{user.name}</td>
                  <td className="td-email">{user.email}</td>
                  <td className="td-phone">{user.phone}</td>
                  <td>
                    <span className="company-badge">{user.company.name}</span>
                  </td>
                  <td>
                    <Link
                      href={`/users/${user.id}`}
                      id={`view-posts-${user.id}`}
                      className="btn-view-posts"
                    >
                      View Posts
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="table-footer">
        <span>
          Showing {start}–{end} of {filteredUsers.length} entries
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
