import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import type { UserRole } from '../types/auth';

interface ProtectedRouteProps {
  role: UserRole;
}

export function ProtectedRoute({ role }: ProtectedRouteProps) {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) return <div className="auth-loading">Loading...</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!user) {
    return <Navigate to={role === 'manager' ? '/manager/login' : '/login'} replace />;
  }
  if (user.role !== role) {
    return (
      <Navigate
        to={user.role === 'manager' ? '/manager/dashboard' : '/lead/submit'}
        replace
      />
    );
  }

  return <Outlet />;
}
