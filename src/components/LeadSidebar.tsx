import { useMemo } from 'react';
import type { Ticket } from '../types/ticket';
import { StatCard } from './StatCard';
import { TicketsTable } from './TicketsTable';

interface LeadSidebarProps {
  tickets: Ticket[];
  onSelectTicket: (ticket: Ticket) => void;
}

export function LeadSidebar({ tickets, onSelectTicket }: LeadSidebarProps) {
  const stats = useMemo(() => {
    const count = (status: Ticket['status']) =>
      tickets.filter((t) => t.status === status).length;
    return {
      open: count('Open'),
      inProgress: count('In Progress'),
      resolved: count('Resolved'),
      escalated: count('Escalated'),
    };
  }, [tickets]);

  const recent = tickets.slice(0, 5);

  return (
    <aside className="lead-sidebar">
      <div className="stats-grid stats-grid-2">
        <StatCard label="My Open Submissions" value={stats.open} accent="#3b82f6" />
        <StatCard label="My In Progress" value={stats.inProgress} accent="#f97316" />
        <StatCard label="My Resolved" value={stats.resolved} accent="#22c55e" />
        <StatCard label="My Escalated" value={stats.escalated} accent="#a855f7" />
      </div>

      <div className="panel panel-compact">
        <h3 className="panel-subtitle">My Recent Submissions</h3>
        <TicketsTable
          tickets={recent}
          onSelect={onSelectTicket}
          emptyMessage="You haven't submitted anything yet."
        />
      </div>
    </aside>
  );
}
