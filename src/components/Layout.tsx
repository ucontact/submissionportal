import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface LayoutProps { variant: 'lead' | 'manager'; }

export function Layout({ variant }: LayoutProps) {
  const { user, logout } = useAuth();
  const links = variant === 'lead'
    ? [{ to: '/lead/submit', label: 'New Submission' }, { to: '/lead/my-tickets', label: 'My Submissions' }]
    : [{ to: '/manager/dashboard', label: 'Manager Dashboard' }];

  return (
    <div className="app-shell">
      <header className="app-header"><div className="header-inner">
        <div className="brand"><div className="brand-icon">uC</div><div>
          <h1>uContact Support Portal</h1>
          <p>{variant === 'lead' ? 'Lead Portal' : 'Manager Portal'}</p>
        </div></div>
        <div className="header-user"><span>{user?.name}{user?.title ? ` | ${user.title}` : ''}</span></div>
      </div></header>
      <nav className="app-nav"><div className="nav-inner">
        {links.map((link) => <NavLink key={link.to} to={link.to} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{link.label}</NavLink>)}
        <button type="button" className="nav-link nav-logout" onClick={logout}>Logout</button>
      </div></nav>
      <main className="app-main"><Outlet /></main>
    </div>
  );
}
