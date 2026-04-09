'use client';

import { useState, useEffect } from 'react';
import AddPostForm from './AddPostForm';
import PostTable from './PostTable';
import { usePostStore } from '@/store/usePostStore';

export default function PostManagementClient() {
  const [showForm, setShowForm] = useState(false);
  const [init, setInit] = useState(false);
  const { globalPosts, setGlobalPosts, apiIsLoading, apiError, setApiIsLoading, setApiError } = usePostStore();

  useEffect(() => {
    const fetchGlobalPosts = async () => {

      if (globalPosts.length > 50) {
        setInit(true);
        return;
      }

      setApiIsLoading(true);
      setApiError(null);

      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!res.ok) throw new Error('Failed to fetch posts');
        const data = await res.json();


        setGlobalPosts(data);
      } catch (err: any) {
        setApiError(err.message || 'Something went wrong while fetching posts');
      } finally {
        setApiIsLoading(false);
        setInit(true);
      }
    };

    fetchGlobalPosts();
  }, [setGlobalPosts, setApiIsLoading, setApiError, globalPosts.length]);

  if (!init) {
    return null;
  }

  return (
    <div className="card">
      <div className="card-header">
        <h1 className="card-title">Post Management</h1>
        <button className="btn-add" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add New Post'}
        </button>
      </div>

      <div className="users-status-container">
        {apiIsLoading && <div className="loading-text">Loading posts...</div>}
        {apiError && <div className="error-text">Something went wrong: {apiError}</div>}
      </div>

      {showForm ? (
        <div style={{ padding: '0 24px 24px' }}>
          <AddPostForm userId={1} onSuccess={() => setShowForm(false)} />
        </div>
      ) : (
        !apiIsLoading && !apiError && globalPosts.length > 0 && (
          <PostTable posts={globalPosts} />
        )
      )}
    </div>
  );
}
