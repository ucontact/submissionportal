import type { TicketStatus } from '../types/ticket';

const statusClass: Record<TicketStatus, string> = {
  Open: 'badge-open',
  'In Progress': 'badge-in-progress',
  Resolved: 'badge-resolved',
  Escalated: 'badge-escalated',
  Closed: 'badge-closed',
};

interface StatusBadgeProps {
  status: TicketStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return <span className={`badge ${statusClass[status]}`}>{status}</span>;
}
