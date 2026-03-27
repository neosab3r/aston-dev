import type { Post } from '../model/types';
import styles from './PostCard.module.css';

interface PostCardProps {
  post: Post;
}

const PostCard = ({ post }: PostCardProps) => {
  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{post.title}</h3>
      <p className={styles.body}>{post.body}</p>
      <span className={styles.meta}>
        Post #{post.id} | User #{post.userId}
      </span>
    </article>
  );
};

export default PostCard;