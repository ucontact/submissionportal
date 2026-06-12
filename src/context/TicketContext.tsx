import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Ticket, TicketFormData } from '../types/ticket';
import {
  createTicket,
  getAllTickets,
  updateTicket,
  type ManagerTicketUpdate,
} from '../services/ticketService';

interface TicketContextValue {
  tickets: Ticket[];
  refreshTickets: () => void;
  submitTicket: (form: TicketFormData, performedBy: string) => Ticket;
  managerUpdateTicket: (
    ticketId: string,
    updates: ManagerTicketUpdate,
    performedBy: string,
  ) => Ticket | null;
  getMyTickets: (reporterName: string) => Ticket[];
}

const TicketContext = createContext<TicketContextValue | null>(null);

export function TicketProvider({ children }: { children: ReactNode }) {
  const [tickets, setTickets] = useState<Ticket[]>(() => getAllTickets());

  const refreshTickets = useCallback(() => {
    setTickets(getAllTickets());
  }, []);

  const submitTicket = useCallback((form: TicketFormData, performedBy: string) => {
    const ticket = createTicket(form, performedBy);
    setTickets(getAllTickets());
    return ticket;
  }, []);

  const managerUpdateTicket = useCallback(
    (ticketId: string, updates: ManagerTicketUpdate, performedBy: string) => {
      const updated = updateTicket(ticketId, updates, performedBy);
      setTickets(getAllTickets());
      return updated;
    },
    [],
  );

  const getMyTickets = useCallback((reporterName: string) => {
    return tickets.filter(
      (ticket) => ticket.reportedByName.toLowerCase() === reporterName.toLowerCase(),
    );
  }, [tickets]);

  const value = useMemo(
    () => ({
      tickets,
      refreshTickets,
      submitTicket,
      managerUpdateTicket,
      getMyTickets,
    }),
    [tickets, refreshTickets, submitTicket, managerUpdateTicket, getMyTickets],
  );

  return <TicketContext.Provider value={value}>{children}</TicketContext.Provider>;
}

export function useTickets(): TicketContextValue {
  const ctx = useContext(TicketContext);
  if (!ctx) throw new Error('useTickets must be used within TicketProvider');
  return ctx;
}
