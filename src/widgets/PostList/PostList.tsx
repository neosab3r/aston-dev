import { useGetPostsQuery } from '../../entities/post/api/postApi';
import PostCard from '../../entities/post/ui/PostCard';

const PostList = () => {
  const { data: posts, error, isLoading } = useGetPostsQuery();

  if (isLoading) {
    return <p>⏳ Загрузка постов...</p>;
  }

  if (error) {
    return <p style={{ color: 'red' }}>❌ Ошибка загрузки</p>;
  }

  return (
    <div>
      <h2>Все посты ({posts?.length})</h2>
      {posts?.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
};

export default PostList;