import { useEffect, useState, type ReactNode } from 'react';
import type { Ticket, TicketStatus } from '../types/ticket';
import { STATUS_OPTIONS } from '../types/ticket';
import { formatDateTime } from '../utils/format';
import { StatusBadge } from './StatusBadge';

interface Props {
  ticket: Ticket | null;
  mode: 'read' | 'manage';
  onClose: () => void;
  onSave?: (status: TicketStatus, notes: string) => void;
}

export function TicketDetailPanel({ ticket, mode, onClose, onSave }: Props) {
  const [status, setStatus] = useState<TicketStatus>('Open');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (!ticket) return;
    setStatus(ticket.status);
    setNotes(ticket.notes);
  }, [ticket]);
  if (!ticket) return null;

  const save = () => {
    onSave?.(status, notes);
  };
  const isRequest = ticket.submissionKind === 'Request';

  return <>
    <div className="overlay" onClick={onClose} aria-hidden="true" />
    <aside className="detail-panel" role="dialog" aria-labelledby="ticket-detail-title">
      <div className="detail-header"><div><h2 id="ticket-detail-title">{ticket.id}</h2><p className="detail-meta">Submitted {formatDateTime(ticket.createdAt)} | Last updated {formatDateTime(ticket.updatedAt)}</p></div><button type="button" className="btn-icon" onClick={onClose} aria-label="Close">x</button></div>
      <div className="detail-body">
        <Section title="Overview"><div className="detail-grid">
          <Item label="Submitted By" value={ticket.reportedByName} />
          <Item label="Country" value={ticket.reportedByCountry || ticket.reportedByTeam || '-'} />
          <Item label="Title" value={ticket.reportedByTitle || '-'} />
          <Item label="Submission Type" value={ticket.submissionKind || 'Issue'} />
          <Item label="Date / Time" value={formatDateTime(ticket.issueDateTime)} />
          {isRequest ? <><Item label="Request Type" value={ticket.requestType} />{ticket.requestType === 'New Dialer List' && <Item label="Channel" value={ticket.requestChannel} />}</> : <><Item label="System" value={ticket.systemAffected} /><Item label="Issue Type" value={ticket.issueType} /></>}
          <Item label="Status" value={<StatusBadge status={ticket.status} />} />
          <Item label="Assigned To" value={ticket.assignedTo ?? '-'} />
        </div></Section>
        <Section title="Description"><p className="detail-text">{ticket.description}</p></Section>
        {!isRequest && <Section title="Affected Area and References"><div className="detail-grid">
          <Item label="Affected Team" value={ticket.affectedTeam || '-'} />
          <Item label="Affected Agent" value={ticket.affectedAgent || '-'} />
          <Item label="Customer Number" value={ticket.customerNumber || '-'} />
          <Item label="Campaign Name" value={ticket.campaignName || '-'} />
        </div></Section>}
        {ticket.stepsTaken?.length > 0 && <Section title="Steps Already Taken"><ul className="detail-list">{ticket.stepsTaken.map((step) => <li key={step}>{step}</li>)}</ul></Section>}
        {(ticket.errorMessage || ticket.screenshotDataUrl) && <Section title="Error / Screenshot">{ticket.errorMessage && <p className="detail-text error-text">{ticket.errorMessage}</p>}{ticket.screenshotDataUrl && <img src={ticket.screenshotDataUrl} alt="Screenshot attachment" className="screenshot-preview" />}</Section>}
        {ticket.notes && (mode === 'read' || ticket.status === 'Resolved') && <Section title="Notes"><p className="detail-text">{ticket.notes}</p></Section>}
        {mode === 'manage' && ticket.status !== 'Resolved' && <section className="detail-section manager-controls"><h3>Manager Actions</h3>
          <label>Status<select value={status} onChange={(e) => setStatus(e.target.value as TicketStatus)}>{STATUS_OPTIONS.map((option) => <option key={option}>{option}</option>)}</select></label>
          <label>Notes<textarea rows={5} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Add an optional update about this submission..." /></label>
          <div className="detail-actions"><button type="button" className="btn btn-primary" onClick={save}>Save Changes</button></div>
        </section>}
        {mode === 'manage' && ticket.status === 'Resolved' && <div className="success-banner">This submission is resolved and can no longer be edited.</div>}
        <Section title="History"><ul className="history-list">{[...ticket.history].reverse().map((entry) => <li key={entry.id}><span className="history-action">{entry.action}</span><span className="history-meta">{formatDateTime(entry.timestamp)} | {entry.performedBy}</span></li>)}</ul></Section>
      </div>
    </aside>
  </>;
}

function Section({ title, children }: { title: string; children: ReactNode }) { return <section className="detail-section"><h3>{title}</h3>{children}</section>; }
function Item({ label, value }: { label: string; value: ReactNode }) { return <div className="detail-item"><span className="detail-label">{label}</span><span className="detail-value">{value}</span></div>; }
