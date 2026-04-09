'use client';

import { useState, useCallback, useMemo } from 'react';
import { Post } from '@/types';

const PAGE_SIZE = 10;

interface PostTableProps {
  posts: Post[];
}

export default function PostTable({ posts }: PostTableProps) {
  const [page, setPage] = useState(1);

  const totalPages = useMemo(
    () => Math.ceil(posts.length / PAGE_SIZE),
    [posts.length]
  );

  const paginatedPosts = useMemo(
    () => posts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [posts, page]
  );

  const handlePage = useCallback((p: number) => setPage(p), []);
  const handlePrev = useCallback(() => setPage((p) => Math.max(1, p - 1)), []);
  const handleNext = useCallback(
    () => setPage((p) => Math.min(totalPages, p + 1)),
    [totalPages]
  );

  const start = posts.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const end = Math.min(page * PAGE_SIZE, posts.length);

  return (
    <>
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>TITLE</th>
              <th>BODY</th>
              <th>USER ID</th>
            </tr>
          </thead>
          <tbody>
            {paginatedPosts.length === 0 ? (
              <tr className="empty-row">
                <td colSpan={4}>No posts found.</td>
              </tr>
            ) : (
              paginatedPosts.map((post) => (
                <tr key={`${post.id}-${post.userId}`}>
                  <td style={{ fontWeight: '600', color: '#888' }}>{post.id}</td>
                  <td className="td-name" style={{ maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {post.title}
                  </td>
                  <td style={{ maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {post.body}
                  </td>
                  <td>
                    <span className="company-badge">User {post.userId}</span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="table-footer">
        <span>
          Showing {start}–{end} of {posts.length} entries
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
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {

              if (
                totalPages > 7 &&
                p !== 1 &&
                p !== totalPages &&
                (p < page - 1 || p > page + 1)
              ) {
                if (p === page - 2 || p === page + 2) {
                  return <span key={p} style={{ color: '#888' }}>...</span>;
                }
                return null;
              }

              return (
                <button
                  key={p}
                  className={`page-btn ${page === p ? 'page-btn-active' : ''}`}
                  onClick={() => handlePage(p)}
                  aria-label={`Page ${p}`}
                >
                  {p}
                </button>
              );
            })}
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
