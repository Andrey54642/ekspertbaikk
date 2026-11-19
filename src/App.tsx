import { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { BikeProvider } from './context/BikeContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import RepairPage from './pages/RepairPage';
import CouriersPage from './pages/CouriersPage';
import BlogPage from './pages/BlogPage';
import NewsPage from './pages/NewsPage';
import AdminLogin from './pages/AdminLogin';
import AdminPanel from './pages/AdminPanel';

function AdminRoute() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem('admin_auth') === 'true'
  );

  const handleLogin = () => {
    sessionStorage.setItem('admin_auth', 'true');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('admin_auth');
    setIsAuthenticated(false);
  };

  return isAuthenticated
    ? <AdminPanel onLogout={handleLogout} />
    : <AdminLogin onLogin={handleLogin} />;
}

function App() {
  return (
    <BikeProvider>
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/repair" element={<RepairPage />} />
            <Route path="/couriers" element={<CouriersPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/news/:channel/:msgId" element={<NewsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
          <Route path="/admin" element={<AdminRoute />} />
        </Routes>
      </HashRouter>
    </BikeProvider>
  );
}

export default App;
