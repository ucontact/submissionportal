import type { TicketStatus } from '../types/ticket';
import {
  ISSUE_TYPE_OPTIONS,
  STATUS_OPTIONS,
  SYSTEM_OPTIONS,
} from '../types/ticket';

export interface ManagerFilterState {
  search: string;
  dateFrom: string;
  dateTo: string;
  team: string;
  system: string;
  issueType: string;
  status: string;
}

export const defaultFilters: ManagerFilterState = {
  search: '',
  dateFrom: '',
  dateTo: '',
  team: '',
  system: '',
  issueType: '',
  status: '',
};

interface ManagerFiltersProps {
  filters: ManagerFilterState;
  teams: string[];
  onChange: (filters: ManagerFilterState) => void;
  onReset: () => void;
}

export function ManagerFilters({ filters, teams, onChange, onReset }: ManagerFiltersProps) {
  const update = <K extends keyof ManagerFilterState>(key: K, value: ManagerFilterState[K]) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div className="panel filters-panel">
      <div className="filters-header">
        <h3>Filters</h3>
        <button type="button" className="btn btn-sm btn-muted" onClick={onReset}>
          Reset
        </button>
      </div>
      <div className="filters-grid">
        <label>
          Search
          <input
            type="search"
            placeholder="Ticket ID, name, description..."
            value={filters.search}
            onChange={(e) => update('search', e.target.value)}
          />
        </label>
        <label>
          Date From
          <input
            type="date"
            value={filters.dateFrom}
            onChange={(e) => update('dateFrom', e.target.value)}
          />
        </label>
        <label>
          Date To
          <input
            type="date"
            value={filters.dateTo}
            onChange={(e) => update('dateTo', e.target.value)}
          />
        </label>
        <label>
          Country
          <select value={filters.team} onChange={(e) => update('team', e.target.value)}>
            <option value="">All countries</option>
            {teams.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
        <label>
          System
          <select value={filters.system} onChange={(e) => update('system', e.target.value)}>
            <option value="">All systems</option>
            {SYSTEM_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label>
          Issue Category
          <select value={filters.issueType} onChange={(e) => update('issueType', e.target.value)}>
            <option value="">All types</option>
            {ISSUE_TYPE_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
        <label>
          Status
          <select value={filters.status} onChange={(e) => update('status', e.target.value)}>
            <option value="">All statuses</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}

export function applyManagerFilters<T extends {
  id: string;
  issueDateTime: string;
  reportedByTeam: string;
  reportedByCountry?: string;
  systemAffected: string;
  issueType: string;
  status: TicketStatus;
  reportedByName: string;
  description: string;
}>(tickets: T[], filters: ManagerFilterState): T[] {
  return tickets.filter((t) => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const haystack = [
        t.id,
        t.reportedByName,
        t.reportedByTeam,
        t.description,
        t.systemAffected,
        t.issueType,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    if (filters.dateFrom) {
      const from = new Date(filters.dateFrom).getTime();
      if (new Date(t.issueDateTime).getTime() < from) return false;
    }

    if (filters.dateTo) {
      const to = new Date(filters.dateTo);
      to.setHours(23, 59, 59, 999);
      if (new Date(t.issueDateTime).getTime() > to.getTime()) return false;
    }

    if (filters.team && (t.reportedByCountry || t.reportedByTeam) !== filters.team) return false;
    if (filters.system && t.systemAffected !== filters.system) return false;
    if (filters.issueType && t.issueType !== filters.issueType) return false;
    if (filters.status && t.status !== filters.status) return false;

    return true;
  });
}
