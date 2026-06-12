const TICKETS_KEY = 'ucontact_tickets';
const COUNTER_KEY = 'ucontact_ticket_counter';
const SESSION_KEY = 'ucontact_session';

export function loadTickets<T>(): T[] {
  try {
    const raw = localStorage.getItem(TICKETS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as T[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveTickets<T>(tickets: T[]): void {
  localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets));
}

export function getYearCounter(year: number): number {
  try {
    const raw = localStorage.getItem(COUNTER_KEY);
    if (!raw) return 0;
    const counters = JSON.parse(raw) as Record<string, number>;
    return counters[String(year)] ?? 0;
  } catch {
    return 0;
  }
}

export function incrementYearCounter(year: number): number {
  const counters: Record<string, number> = {};
  try {
    const raw = localStorage.getItem(COUNTER_KEY);
    if (raw) Object.assign(counters, JSON.parse(raw) as Record<string, number>);
  } catch {
    // ignore
  }
  const next = (counters[String(year)] ?? 0) + 1;
  counters[String(year)] = next;
  localStorage.setItem(COUNTER_KEY, JSON.stringify(counters));
  return next;
}

export function loadSession<T>(): T | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function saveSession<T>(session: T): void {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
}
