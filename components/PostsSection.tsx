'use client';

import { useEffect } from 'react';
import PostCard from './PostCard';
import AddPostForm from './AddPostForm';
import { usePostStore } from '@/store/usePostStore';

interface PostsSectionProps {
  userId: number;
}

export default function PostsSection({ userId }: PostsSectionProps) {
  const { posts, apiIsLoading, apiError, setPosts, setApiIsLoading, setApiError } = usePostStore();

  const userPosts = posts[userId] || [];

  useEffect(() => {

    const fetchPosts = async () => {
      if (userPosts.length > 0) return;

      setApiIsLoading(true);
      setApiError(null);

      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
        if (!res.ok) throw new Error('Failed to fetch posts');
        const data = await res.json();

        setPosts(userId, data);
      } catch (err: any) {
        setApiError(err.message || 'Something went wrong while fetching posts');
      } finally {
        setApiIsLoading(false);
      }
    };

    fetchPosts();
  }, [userId, setPosts, setApiIsLoading, setApiError, userPosts.length]);

  return (
    <>
      <div className="posts-status-container">
        {apiIsLoading && <div className="loading-text">Loading posts...</div>}
        {apiError && <div className="error-text">Something went wrong: {apiError}</div>}
      </div>

      {!apiIsLoading && !apiError && userPosts.length === 0 ? (
        <p className="empty-posts">No posts found for this user.</p>
      ) : (
        <div className="posts-grid">
          {userPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </>
  );
}
