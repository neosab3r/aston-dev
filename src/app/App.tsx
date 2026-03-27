import MainLayout from '../shared/layouts/MainLayout';
import PostList from '../widgets/PostList/PostList';
import { ThemeProvider } from '../shared/lib/theme/ThemeProvider';

const App = () => {
  return (
    <ThemeProvider>
      <MainLayout>
        <PostList />
      </MainLayout>
    </ThemeProvider>
  );
};

export default App;