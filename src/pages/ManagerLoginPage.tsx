import { useState, type FormEvent } from 'react';
import { Navigate, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function ManagerLoginPage() {
  const { user, loginAsManager } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (user) {
    return <Navigate to={user.role === 'manager' ? '/manager/dashboard' : '/lead/submit'} replace />;
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setError('');
    if (!loginAsManager(email, password)) {
      setError('Incorrect manager email or password.');
      return;
    }
    navigate('/manager/dashboard');
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand">
          <div className="brand-icon brand-icon-lg">uC</div>
          <h1>Manager Portal</h1>
          <p>Sign in to review and manage all submissions.</p>
        </div>
        {error && <div className="error-banner">{error}</div>}
        <form className="login-form" onSubmit={handleSubmit}>
          <label>Email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
          <label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
          <button type="submit" className="btn btn-primary btn-lg btn-block">Sign In</button>
        </form>
        <p className="login-footer"><Link to="/login">Back to lead access</Link></p>
      </div>
    </div>
  );
}
