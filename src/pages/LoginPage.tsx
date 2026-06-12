import { useMemo, useState, type FormEvent } from 'react';
import { Navigate, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { COUNTRIES, LEADS, type Country } from '../data/roster';

export function LoginPage() {
  const { user, loginAsLead } = useAuth();
  const navigate = useNavigate();
  const [country, setCountry] = useState<Country | ''>('');
  const [leadName, setLeadName] = useState('');
  const leads = useMemo(() => LEADS.filter((lead) => lead.country === country), [country]);
  const selectedLead = leads.find((lead) => lead.name === leadName);

  if (user) {
    return <Navigate to={user.role === 'manager' ? '/manager/dashboard' : '/lead/submit'} replace />;
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!selectedLead) return;
    loginAsLead(selectedLead);
    navigate('/lead/submit');
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand">
          <div className="brand-icon brand-icon-lg">uC</div>
          <h1>uContact Support Portal</h1>
          <p>Select your country and name to submit an issue or request.</p>
        </div>
        <form className="login-form" onSubmit={handleSubmit}>
          <label>
            Country
            <select value={country} onChange={(event) => { setCountry(event.target.value as Country); setLeadName(''); }} required>
              <option value="">Select country</option>
              {COUNTRIES.map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>
          <label>
            Your Name
            <select value={leadName} onChange={(event) => setLeadName(event.target.value)} disabled={!country} required>
              <option value="">Select your name</option>
              {leads.map((lead) => <option key={lead.name}>{lead.name}</option>)}
            </select>
          </label>
          <label>
            Title
            <input type="text" value={selectedLead?.title ?? ''} readOnly placeholder="Filled automatically" />
          </label>
          <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={!selectedLead}>
            Continue to Submission Form
          </button>
        </form>
        <p className="login-footer">Manager? <Link to="/manager/login">Sign in to the manager portal</Link></p>
      </div>
    </div>
  );
}

