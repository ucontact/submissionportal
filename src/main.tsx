import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { TicketProvider } from './context/TicketContext';
import { ToastProvider } from './context/ToastContext';
import './index.css';

function Root() {
  return (
    <HashRouter>
      <AuthProvider>
        <TicketProvider>
          <ToastProvider>
            <App />
          </ToastProvider>
        </TicketProvider>
      </AuthProvider>
    </HashRouter>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
