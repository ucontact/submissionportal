import type { Ticket, TicketFormData, TicketHistoryEntry, TicketStatus } from '../types/ticket';
import { getYearCounter, incrementYearCounter, loadTickets, saveTickets } from './storage';

function generateId(): string {
  const year = new Date().getFullYear();
  const next = incrementYearCounter(year);
  return `UC-${year}-${String(next).padStart(6, '0')}`;
}

function createHistoryEntry(action: string, performedBy: string): TicketHistoryEntry {
  return {
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    action,
    performedBy,
  };
}

export function getAllTickets(): Ticket[] {
  return loadTickets<Ticket>().map((ticket) => {
    const legacy = ticket as unknown as {
      submissionKind?: string;
      didCampaignNumber?: string;
      requestType?: string;
      resolutionNotes?: string;
    };

    return {
    ...ticket,
    submissionKind: legacy.submissionKind === 'Dialer Request' ? 'Request' : (ticket.submissionKind ?? 'Issue'),
    reportedByCountry: ticket.reportedByCountry ?? '',
    reportedByTitle: ticket.reportedByTitle ?? '',
    requestType: legacy.requestType === 'Other' ? 'Other' : 'New Dialer List',
    requestChannel: ticket.requestChannel ?? '',
    affectedScope: ticket.affectedScope ?? 'Team',
    affectedTeam: ticket.affectedTeam ?? ticket.reportedByTeam ?? '',
    affectedAgent: ticket.affectedAgent ?? '',
    campaignName: ticket.campaignName ?? legacy.didCampaignNumber ?? '',
    notes: ticket.notes ?? legacy.resolutionNotes ?? '',
  } as Ticket;
  }).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export function getTicketsByReporter(name: string): Ticket[] {
  return getAllTickets().filter(
    (t) => t.reportedByName.toLowerCase() === name.toLowerCase(),
  );
}

export function getTicketById(id: string): Ticket | undefined {
  return getAllTickets().find((t) => t.id === id);
}

export function createTicket(form: TicketFormData, performedBy: string): Ticket {
  const now = new Date().toISOString();
  const ticket: Ticket = {
    id: generateId(),
    ...form,
    status: 'Open',
    assignedTo: null,
    internalNotes: '',
    notes: '',
    history: [createHistoryEntry('Ticket created', performedBy)],
    createdAt: now,
    updatedAt: now,
    resolvedAt: null,
  };

  const tickets = loadTickets<Ticket>();
  tickets.unshift(ticket);
  saveTickets(tickets);
  return ticket;
}

export interface ManagerTicketUpdate {
  status?: TicketStatus;
  assignedTo?: string | null;
  internalNotes?: string;
  notes?: string;
}

export function updateTicket(
  ticketId: string,
  updates: ManagerTicketUpdate,
  performedBy: string,
): Ticket | null {
  const tickets = getAllTickets();
  const index = tickets.findIndex((t) => t.id === ticketId);
  if (index === -1) return null;

  const ticket = { ...tickets[index] };
  if (ticket.status === 'Resolved') return null;
  const history = [...(ticket.history ?? [])];
  const now = new Date().toISOString();

  if (updates.status !== undefined && updates.status !== ticket.status) {
    history.push(
      createHistoryEntry(
        `Status changed from ${ticket.status} to ${updates.status}`,
        performedBy,
      ),
    );
    ticket.status = updates.status;
    if (updates.status === 'Resolved' || updates.status === 'Closed') {
      ticket.resolvedAt = now;
    }
  }

  if (updates.assignedTo !== undefined && updates.assignedTo !== ticket.assignedTo) {
    if (updates.assignedTo) {
      history.push(
        createHistoryEntry(`Assigned to ${updates.assignedTo}`, performedBy),
      );
    } else {
      history.push(createHistoryEntry('Assignment removed', performedBy));
    }
    ticket.assignedTo = updates.assignedTo;
  }

  if (
    updates.internalNotes !== undefined &&
    updates.internalNotes.trim() !== (ticket.internalNotes ?? '').trim()
  ) {
    history.push(createHistoryEntry('Internal note added', performedBy));
    ticket.internalNotes = updates.internalNotes;
  }

  if (updates.notes !== undefined && updates.notes.trim() !== (ticket.notes ?? '').trim()) {
    history.push(createHistoryEntry('Notes updated', performedBy));
    ticket.notes = updates.notes;
  }

  ticket.history = history;
  ticket.updatedAt = now;
  tickets[index] = ticket;
  saveTickets(tickets);
  return ticket;
}

export function getAverageResolutionHours(): number | null {
  const resolved = getAllTickets().filter(
    (t) => t.resolvedAt && (t.status === 'Resolved' || t.status === 'Closed'),
  );
  if (resolved.length === 0) return null;

  const totalMs = resolved.reduce((sum, t) => {
    const created = new Date(t.createdAt).getTime();
    const resolvedAt = new Date(t.resolvedAt!).getTime();
    return sum + (resolvedAt - created);
  }, 0);

  return totalMs / resolved.length / (1000 * 60 * 60);
}

export function peekNextTicketId(): string {
  const year = new Date().getFullYear();
  const next = getYearCounter(year) + 1;
  return `UC-${year}-${String(next).padStart(6, '0')}`;
}
