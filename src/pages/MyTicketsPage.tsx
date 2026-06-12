import { useMemo, useState } from 'react';
import { TicketDetailPanel } from '../components/TicketDetailPanel';
import { TicketsTable } from '../components/TicketsTable';
import { useAuth } from '../context/AuthContext';
import { useTickets } from '../context/TicketContext';
import type { Ticket } from '../types/ticket';

export function MyTicketsPage() {
  const { user } = useAuth();
  const { getMyTickets } = useTickets();
  const [selected, setSelected] = useState<Ticket | null>(null);

  const myTickets = useMemo(
    () => (user ? getMyTickets(user.name) : []),
    [user, getMyTickets],
  );

  return (
    <div className="page-content">
      <div className="panel">
        <h2 className="panel-title">My Submissions</h2>
        <p className="panel-desc">View the issues and dialer requests you have submitted.</p>
        <TicketsTable
          tickets={myTickets}
          onSelect={setSelected}
          emptyMessage="You haven't submitted anything yet."
        />
      </div>
      <TicketDetailPanel
        ticket={selected}
        mode="read"
        onClose={() => setSelected(null)}
      />
    </div>
  );
}
