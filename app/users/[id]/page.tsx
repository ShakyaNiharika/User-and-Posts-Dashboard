import Link from 'next/link';
import PostCard from '@/components/PostCard';
import { User, Post } from '@/types';

interface PageParams {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageParams) {
  const { id } = await params;
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  const user: User = await res.json();
  return {
    title: `${user.name}'s Posts | User & Posts Dashboard`,
    description: `Viewing all posts by ${user.name} from ${user.company.name}`,
  };
}

async function getUser(id: string): Promise<User> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('User not found');
  return res.json();
}

async function getUserPosts(id: string): Promise<Post[]> {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${id}`,
    { cache: 'no-store' }
  );
  if (!res.ok) throw new Error('Failed to fetch posts');
  return res.json();
}

export default async function UserPostsPage({ params }: PageParams) {
  const { id } = await params;

  const [user, posts] = await Promise.all([getUser(id), getUserPosts(id)]);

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
          <span className="breadcrumb-current">{user.name}</span>
        </nav>
        <div className="page-header-right">
          <div className="avatar-badge">
            <span>Development User</span>
            <div className="avatar-circle">👤</div>
          </div>
        </div>
      </div>

      <div className="page-body">
        <div className="user-info-bar">
          <div>
            <div className="user-info-name">{user.name}&apos;s Posts</div>
            <div className="user-info-sub">
              {user.email}&nbsp;·&nbsp;{user?.company?.name}&nbsp;·&nbsp;
              {posts.length} posts
            </div>
          </div>
          <Link href="/users" className="btn-back">
            ← Back to Users
          </Link>
        </div>

        {posts.length === 0 ? (
          <p className="empty-posts">No posts found for this user.</p>
        ) : (
          <div className="posts-grid">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
