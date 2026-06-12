import { useMemo, useState } from 'react';
import { LeadSidebar } from '../components/LeadSidebar';
import { TicketDetailPanel } from '../components/TicketDetailPanel';
import { TicketForm } from '../components/TicketForm';
import { useAuth } from '../context/AuthContext';
import { useTickets } from '../context/TicketContext';
import { useToast } from '../context/ToastContext';
import type { Ticket } from '../types/ticket';

export function SubmitTicketPage() {
  const { user } = useAuth();
  const { submitTicket, getMyTickets } = useTickets();
  const { showToast } = useToast();
  const [selected, setSelected] = useState<Ticket | null>(null);

  const myTickets = useMemo(
    () => (user ? getMyTickets(user.name) : []),
    [user, getMyTickets],
  );

  if (!user) return null;

  return (
    <div className="lead-layout">
      <TicketForm
        defaultName={user.name}
        defaultCountry={user.country}
        defaultTitle={user.title}
        onSubmit={(form) => {
          const ticket = submitTicket(form, user.name);
          showToast(`Submission ${ticket.id} sent successfully.`, 'success');
        }}
      />
      <LeadSidebar tickets={myTickets} onSelectTicket={setSelected} />
      <TicketDetailPanel
        ticket={selected}
        mode="read"
        onClose={() => setSelected(null)}
      />
    </div>
  );
}
