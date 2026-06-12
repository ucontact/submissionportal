import { useEffect, useMemo, useState } from 'react';
import {
  applyManagerFilters,
  defaultFilters,
  ManagerFilters,
  type ManagerFilterState,
} from '../components/ManagerFilters';
import { ManagerTicketTable } from '../components/ManagerTicketTable';
import { StatCard } from '../components/StatCard';
import { TicketDetailPanel } from '../components/TicketDetailPanel';
import { useAuth } from '../context/AuthContext';
import { useTickets } from '../context/TicketContext';
import { useToast } from '../context/ToastContext';
import type { Ticket, TicketStatus } from '../types/ticket';
import { getAverageResolutionHours } from '../services/ticketService';
import { formatDuration } from '../utils/format';

export function ManagerDashboardPage() {
  const { user } = useAuth();
  const { tickets, managerUpdateTicket } = useTickets();
  const { showToast } = useToast();
  const [filters, setFilters] = useState<ManagerFilterState>(defaultFilters);
  const [selected, setSelected] = useState<Ticket | null>(null);

  useEffect(() => {
    if (!selected) return;
    const current = tickets.find((ticket) => ticket.id === selected.id);
    if (current && current !== selected) setSelected(current);
  }, [tickets, selected]);

  const teams = useMemo(
    () => [...new Set(tickets.map((t) => t.reportedByCountry || t.reportedByTeam).filter(Boolean))].sort(),
    [tickets],
  );

  const filtered = useMemo(
    () => applyManagerFilters(tickets, filters),
    [tickets, filters],
  );

  const stats = useMemo(() => {
    const count = (fn: (t: Ticket) => boolean) => tickets.filter(fn).length;
    return {
      total: tickets.length,
      open: count((t) => t.status === 'Open'),
      inProgress: count((t) => t.status === 'In Progress'),
      resolved: count((t) => t.status === 'Resolved'),
      escalated: count((t) => t.status === 'Escalated'),
      avgResolution: getAverageResolutionHours(),
    };
  }, [tickets]);

  const handleSave = (status: TicketStatus, notes: string) => {
    if (!selected || !user) return;
    if (selected.status === 'Resolved') {
      showToast('Resolved submissions cannot be edited.', 'error');
      return;
    }
    const managerIdentity = user.email || user.name;
    const updated = managerUpdateTicket(selected.id, {
      status,
      assignedTo: managerIdentity,
      notes,
    }, managerIdentity);
    if (updated) {
      setSelected(updated);
      showToast(`Submission ${updated.id} updated to ${updated.status}.`, 'success');
    } else {
      showToast('The submission could not be updated. It may already be resolved.', 'error');
    }
  };

  return (
    <div className="manager-page">
      <div className="stats-grid stats-grid-7">
        <StatCard label="Total Submissions" value={stats.total} accent="#0d9488" />
        <StatCard label="Open" value={stats.open} accent="#3b82f6" />
        <StatCard label="In Progress" value={stats.inProgress} accent="#f97316" />
        <StatCard label="Resolved" value={stats.resolved} accent="#22c55e" />
        <StatCard label="Escalated" value={stats.escalated} accent="#a855f7" />
        <StatCard
          label="Avg Resolution Time"
          value={formatDuration(stats.avgResolution)}
          accent="#64748b"
        />
      </div>

      <ManagerFilters
        filters={filters}
        teams={teams}
        onChange={setFilters}
        onReset={() => setFilters(defaultFilters)}
      />

      <div className="panel">
        <div className="panel-header-row">
          <h2 className="panel-title">All Submissions</h2>
          <span className="result-count">
            {filtered.length} of {tickets.length} submissions
          </span>
        </div>
        <ManagerTicketTable tickets={filtered} onSelect={setSelected} />
      </div>

      <TicketDetailPanel
        ticket={selected}
        mode="manage"
        onClose={() => setSelected(null)}
        onSave={handleSave}
      />
    </div>
  );
}
