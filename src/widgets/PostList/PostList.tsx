import { useGetPostsQuery } from '../../entities/post/api/postApi';
import PostCard from '../../entities/post/ui/PostCard';
import styles from './PostList.module.css';

const PostList = () => {
  const { data: posts, error, isLoading } = useGetPostsQuery();

  if (isLoading) {
    return <p className={styles.loading}>⏳ Загрузка постов...</p>;
  }

  if (error) {
    return <p className={styles.error}>❌ Ошибка загрузки</p>;
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>
        Все посты <span className={styles.count}>({posts?.length})</span>
      </h2>
      {posts?.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
};

export default PostList;