import type { Ticket } from '../types/ticket';
import { formatDateTime } from '../utils/format';
import { StatusBadge } from './StatusBadge';

interface TicketsTableProps {
  tickets: Ticket[];
  onSelect: (ticket: Ticket) => void;
  showReporter?: boolean;
  showAction?: boolean;
  emptyMessage?: string;
}

export function TicketsTable({
  tickets,
  onSelect,
  showReporter = false,
  showAction = false,
  emptyMessage = 'No tickets yet.',
}: TicketsTableProps) {
  if (tickets.length === 0) {
    return <div className="empty-state">{emptyMessage}</div>;
  }

  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>Submission ID</th>
            <th>Date / Time</th>
            {showReporter && (
              <>
                <th>Reported By</th>
                <th>Country</th>
              </>
            )}
            <th>Type</th>
            <th>Category</th>
            <th>Status</th>
            {showAction && <th>Action</th>}
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => (
            <tr
              key={ticket.id}
              className="clickable-row"
              onClick={() => onSelect(ticket)}
            >
              <td className="mono">{ticket.id}</td>
              <td>{formatDateTime(ticket.issueDateTime)}</td>
              {showReporter && (
                <>
                  <td>{ticket.reportedByName}</td>
                  <td>{ticket.reportedByCountry || ticket.reportedByTeam}</td>
                </>
              )}
              <td>{ticket.submissionKind || 'Issue'}</td>
              <td>{ticket.submissionKind === 'Request' ? (ticket.requestType === 'Other' ? 'Other' : `${ticket.requestType} - ${ticket.requestChannel}`) : ticket.issueType}</td>
              <td>
                <StatusBadge status={ticket.status} />
              </td>
              {showAction && (
                <td>
                  <button
                    type="button"
                    className="btn btn-sm btn-secondary"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelect(ticket);
                    }}
                  >
                    View
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
