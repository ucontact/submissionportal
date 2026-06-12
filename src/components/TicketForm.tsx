import { useMemo, useState, type FormEvent } from 'react';
import { AGENTS } from '../data/roster';
import type { StepTaken, TicketFormData } from '../types/ticket';
import { ISSUE_TYPE_OPTIONS, REQUEST_CHANNEL_OPTIONS, REQUEST_TYPE_OPTIONS, STEPS_TAKEN_OPTIONS, SYSTEM_OPTIONS } from '../types/ticket';
import { datetimeLocalToIso, toDatetimeLocalValue } from '../utils/format';

interface TicketFormProps {
  defaultName: string;
  defaultCountry: string;
  defaultTitle: string;
  onSubmit: (data: TicketFormData) => void;
}

const initialForm = (name: string, country: string, title: string): TicketFormData => ({
  submissionKind: 'Issue', reportedByName: name, reportedByCountry: country,
  reportedByTitle: title, reportedByTeam: '', issueDateTime: datetimeLocalToIso(toDatetimeLocalValue()),
  systemAffected: 'uContact', issueType: 'Calls not going through', requestType: 'New Dialer List',
  requestChannel: '', description: '', customerNumber: '', campaignName: '',
  affectedScope: 'Team', affectedTeam: '', affectedAgent: '', stepsTaken: [], errorMessage: '',
  screenshotDataUrl: null, screenshotName: null,
});

export function TicketForm({ defaultName, defaultCountry, defaultTitle, onSubmit }: TicketFormProps) {
  const [form, setForm] = useState<TicketFormData>(() => initialForm(defaultName, defaultCountry, defaultTitle));
  const [submitted, setSubmitted] = useState(false);
  const countryAgents = useMemo(() => AGENTS.filter((agent) => agent.country === defaultCountry), [defaultCountry]);
  const teams = useMemo(() => [...new Set(countryAgents.map((agent) => agent.team))].sort(), [countryAgents]);
  const teamAgents = countryAgents.filter((agent) => agent.team === form.affectedTeam);
  const update = <K extends keyof TicketFormData>(key: K, value: TicketFormData[K]) => setForm((prev) => ({ ...prev, [key]: value }));

  const toggleStep = (step: StepTaken) => update('stepsTaken', form.stepsTaken.includes(step) ? form.stepsTaken.filter((item) => item !== step) : [...form.stepsTaken, step]);
  const handleScreenshot = (file: File | null) => {
    if (!file) { update('screenshotDataUrl', null); update('screenshotName', null); return; }
    if (file.size > 2 * 1024 * 1024) { alert('Screenshot must be under 2MB.'); return; }
    const reader = new FileReader();
    reader.onload = () => { update('screenshotDataUrl', reader.result as string); update('screenshotName', file.name); };
    reader.readAsDataURL(file);
  };
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!form.description.trim()) return alert('Please provide a description.');
    if (form.submissionKind === 'Issue' && !form.affectedTeam) return alert('Please select the affected team.');
    if (form.submissionKind === 'Issue' && form.affectedScope === 'Specific agent' && !form.affectedAgent) return alert('Please select the affected agent.');
    if (form.submissionKind === 'Request' && form.requestType === 'New Dialer List' && !form.requestChannel) return alert('Please select a request channel.');
    onSubmit(form);
    setSubmitted(true);
    setForm(initialForm(defaultName, defaultCountry, defaultTitle));
    setTimeout(() => setSubmitted(false), 8000);
  };

  return (
    <div className="panel">
      <h2 className="panel-title">Submit an Issue or Request</h2>
      {submitted && <div className="success-banner" role="status">Your submission was sent successfully.</div>}
      <form className="ticket-form" onSubmit={handleSubmit}>
        <fieldset><legend>Submitted By</legend><div className="form-row form-row-3">
          <label>Country<input value={form.reportedByCountry} readOnly /></label>
          <label>Name<input value={form.reportedByName} readOnly /></label>
          <label>Title<input value={form.reportedByTitle} readOnly /></label>
        </div></fieldset>

        <div className="form-row">
          <label>Submission Type<select value={form.submissionKind} onChange={(e) => update('submissionKind', e.target.value as TicketFormData['submissionKind'])}><option>Issue</option><option>Request</option></select></label>
          <label>Date &amp; Time<input type="datetime-local" value={toDatetimeLocalValue(new Date(form.issueDateTime))} onChange={(e) => update('issueDateTime', datetimeLocalToIso(e.target.value))} required /></label>
        </div>

        {form.submissionKind === 'Issue' ? <div className="form-row">
          <label>System Affected<select value={form.systemAffected} onChange={(e) => update('systemAffected', e.target.value as TicketFormData['systemAffected'])}>{SYSTEM_OPTIONS.map((option) => <option key={option}>{option}</option>)}</select></label>
          <label>Issue Type<select value={form.issueType} onChange={(e) => update('issueType', e.target.value as TicketFormData['issueType'])}>{ISSUE_TYPE_OPTIONS.map((option) => <option key={option}>{option}</option>)}</select></label>
        </div> : <div className={form.requestType === 'New Dialer List' ? 'form-row' : ''}>
          <label>Request Type<select value={form.requestType} onChange={(e) => { update('requestType', e.target.value as TicketFormData['requestType']); update('requestChannel', ''); }}>{REQUEST_TYPE_OPTIONS.map((option) => <option key={option}>{option}</option>)}</select></label>
          {form.requestType === 'New Dialer List' && <label>Channel<select value={form.requestChannel} onChange={(e) => update('requestChannel', e.target.value as TicketFormData['requestChannel'])} required><option value="">Select channel</option>{REQUEST_CHANNEL_OPTIONS.map((option) => <option key={option}>{option}</option>)}</select></label>}
        </div>}

        {form.submissionKind === 'Issue' && <fieldset><legend>Who Is Affected</legend><div className="form-row">
          <label>Affected Scope<select value={form.affectedScope} onChange={(e) => { update('affectedScope', e.target.value as TicketFormData['affectedScope']); update('affectedAgent', ''); }}><option>Team</option><option>Specific agent</option></select></label>
          <label>Affected Team<select value={form.affectedTeam} onChange={(e) => { update('affectedTeam', e.target.value); update('affectedAgent', ''); }} required><option value="">Select team</option>{teams.map((team) => <option key={team}>{team}</option>)}</select></label>
        </div>{form.affectedScope === 'Specific agent' && <label>Agent<select value={form.affectedAgent} onChange={(e) => update('affectedAgent', e.target.value)} disabled={!form.affectedTeam} required><option value="">Select agent</option>{teamAgents.map((agent) => <option key={agent.name}>{agent.name}</option>)}</select></label>}</fieldset>}

        <label>Description<textarea rows={5} value={form.description} onChange={(e) => update('description', e.target.value)} placeholder={form.submissionKind === 'Issue' ? 'Describe what happened...' : form.requestType === 'Other' ? 'Describe your request...' : 'Describe the list, campaign, timing, and loading instructions...'} required /></label>

        {form.submissionKind === 'Issue' && <fieldset><legend>Reference Details</legend><div className="form-row">
          <label>Customer Number<input value={form.customerNumber} onChange={(e) => update('customerNumber', e.target.value)} /></label>
          <label>Campaign Name<input value={form.campaignName} onChange={(e) => update('campaignName', e.target.value)} /></label>
        </div></fieldset>}

        {form.submissionKind === 'Issue' && <><fieldset><legend>Steps Taken Before Reporting</legend><div className="checkbox-grid">{STEPS_TAKEN_OPTIONS.map((step) => <label key={step} className="checkbox-label"><input type="checkbox" checked={form.stepsTaken.includes(step)} onChange={() => toggleStep(step)} />{step}</label>)}</div></fieldset>
        <fieldset><legend>Error Message / Screenshot</legend><label>Error Message<textarea rows={3} value={form.errorMessage} onChange={(e) => update('errorMessage', e.target.value)} /></label><label>Screenshot (optional, max 2MB)<input type="file" accept="image/*" onChange={(e) => handleScreenshot(e.target.files?.[0] ?? null)} /></label>{form.screenshotName && <p className="file-hint">Selected: {form.screenshotName}</p>}</fieldset></>}

        <button type="submit" className="btn btn-primary btn-lg">Submit</button>
      </form>
    </div>
  );
}
