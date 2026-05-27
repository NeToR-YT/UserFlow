import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import UsersListPage from './pages/UsersListPage';
import UserFormPage from './pages/UserFormPage';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<UsersListPage />} />
        <Route path="/users/new" element={<UserFormPage />} />
        <Route path="/users/:id/edit" element={<UserFormPage />} />
      </Routes>
    </Layout>
  );
}

export default App;
