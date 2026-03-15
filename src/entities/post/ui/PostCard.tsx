import type { Post } from '../model/types';

interface PostCardProps {
  post: Post;
}

const PostCard = ({ post }: PostCardProps) => {
  return (
    <div style={{
      border: '1px solid #e0e0e0',
      borderRadius: '8px',
      padding: '16px',
      marginBottom: '12px',
      backgroundColor: 'white',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    }}>
      <h3 style={{ margin: '0 0 8px', color: '#1976d2' }}>
        {post.title}
      </h3>
      <p style={{ margin: '0 0 8px', color: '#555', lineHeight: 1.5 }}>
        {post.body}
      </p>
      <span style={{
        fontSize: '0.8rem',
        color: '#999',
      }}>
        Post #{post.id} | User #{post.userId}
      </span>
    </div>
  );
};

export default PostCard;