import { Post } from '@/types';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <div className="post-card">
      <div className="post-card-id">Post #{post.id}</div>
      <h2 className="post-card-title">{post.title}</h2>
      <p className="post-card-body">{post.body}</p>
    </div>
  );
}
