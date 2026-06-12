import { Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { ToastContainer } from './components/ToastContainer';
import { useAuth } from './context/AuthContext';
import { LoginPage } from './pages/LoginPage';
import { ManagerDashboardPage } from './pages/ManagerDashboardPage';
import { MyTicketsPage } from './pages/MyTicketsPage';
import { ManagerLoginPage } from './pages/ManagerLoginPage';
import { SubmitTicketPage } from './pages/SubmitTicketPage';

function HomeRedirect() {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) return <div className="auth-loading">Loading...</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!user) return <Navigate to="/login" replace />;

  return (
    <Navigate
      to={user.role === 'manager' ? '/manager/dashboard' : '/lead/submit'}
      replace
    />
  );
}

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/manager/login" element={<ManagerLoginPage />} />
        <Route path="/" element={<HomeRedirect />} />

        <Route element={<ProtectedRoute role="lead" />}>
          <Route element={<Layout variant="lead" />}>
            <Route path="/lead/submit" element={<SubmitTicketPage />} />
            <Route path="/lead/my-tickets" element={<MyTicketsPage />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute role="manager" />}>
          <Route element={<Layout variant="manager" />}>
            <Route path="/manager/dashboard" element={<ManagerDashboardPage />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ToastContainer />
    </>
  );
}
