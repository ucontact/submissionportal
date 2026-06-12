import type { Ticket } from '../types/ticket';
import { formatDateTime, numbersAffectedLabel } from '../utils/format';
import { StatusBadge } from './StatusBadge';

interface ManagerTicketTableProps {
  tickets: Ticket[];
  onSelect: (ticket: Ticket) => void;
}

export function ManagerTicketTable({ tickets, onSelect }: ManagerTicketTableProps) {
  if (tickets.length === 0) {
    return (
      <div className="empty-state">
        No tickets match your filters. Tickets will appear here once leads submit them.
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table className="data-table manager-table">
        <thead>
          <tr>
            <th>Submission ID</th>
            <th>Date / Time</th>
            <th>Reported By</th>
            <th>Country</th>
            <th>Type</th>
            <th>Category</th>
            <th>Affected</th>
            <th>Status</th>
            <th>Assigned To</th>
            <th>Last Updated</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => (
            <tr key={ticket.id}>
              <td className="mono">{ticket.id}</td>
              <td>{formatDateTime(ticket.issueDateTime)}</td>
              <td>{ticket.reportedByName}</td>
              <td>{ticket.reportedByCountry || ticket.reportedByTeam}</td>
              <td>{ticket.submissionKind || 'Issue'}</td>
              <td>{ticket.submissionKind === 'Request' ? (ticket.requestType === 'Other' ? 'Other' : `${ticket.requestType} - ${ticket.requestChannel}`) : `${ticket.systemAffected} - ${ticket.issueType}`}</td>
              <td className="truncate">{ticket.affectedAgent || ticket.affectedTeam || numbersAffectedLabel(ticket)}</td>
              <td>
                <StatusBadge status={ticket.status} />
              </td>
              <td>{ticket.assignedTo ?? '—'}</td>
              <td>{formatDateTime(ticket.updatedAt)}</td>
              <td>
                <button
                  type="button"
                  className="btn btn-sm btn-secondary"
                  onClick={() => onSelect(ticket)}
                >
                  Open
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
