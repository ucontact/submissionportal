import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { LeadProfile } from '../data/roster';
import type { User } from '../types/auth';
import { clearSession, loadSession, saveSession } from '../services/storage';

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  loginAsLead: (profile: LeadProfile) => void;
  loginAsManager: (email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const MANAGER_EMAIL = import.meta.env.VITE_MANAGER_EMAIL || 'manager@crncy.com';
const MANAGER_PASSWORD = import.meta.env.VITE_MANAGER_PASSWORD || 'ChangeMe123!';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => loadSession<User>());

  const loginAsLead = useCallback((profile: LeadProfile) => {
    const nextUser: User = {
      accountId: `lead:${profile.country}:${profile.name}`,
      name: profile.name,
      email: '',
      country: profile.country,
      title: profile.title,
      role: 'lead',
    };
    saveSession(nextUser);
    setUser(nextUser);
  }, []);

  const loginAsManager = useCallback((email: string, password: string) => {
    if (
      email.trim().toLowerCase() !== MANAGER_EMAIL.trim().toLowerCase() ||
      password !== MANAGER_PASSWORD
    ) {
      return false;
    }

    const nextUser: User = {
      accountId: `manager:${email.trim().toLowerCase()}`,
      name: 'Manager',
      email: email.trim(),
      country: '',
      title: 'Portal Manager',
      role: 'manager',
    };
    saveSession(nextUser);
    setUser(nextUser);
    return true;
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading: false,
      loginAsLead,
      loginAsManager,
      logout,
    }),
    [user, loginAsLead, loginAsManager, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

