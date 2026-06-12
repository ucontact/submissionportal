export type TicketStatus = 'Open' | 'In Progress' | 'Resolved' | 'Escalated' | 'Closed';
export type SubmissionKind = 'Issue' | 'Request';
export type RequestChannel = 'WhatsApp' | 'Telephony' | 'Email';
export type AffectedScope = 'Team' | 'Specific agent';

export type SystemAffected = 'uContact' | 'Telephony' | 'WhatsApp' | 'Email' | 'SMS' | 'Dialer' | 'IVR' | 'Other';
export type IssueType = 'Calls not going through' | 'WhatsApp message not sending' | 'Calls dropping' | 'No audio' | 'Agent unable to log in' | 'Customer not receiving message' | 'Campaign issue' | 'Other';
export type RequestType = 'New Dialer List' | 'Other';
export type StepTaken = 'Restarted browser' | 'Refreshed system' | 'Logged out and back in' | 'Tried another number' | 'Checked internet connection' | 'Cleared cache and cookies' | 'Other';

export interface TicketHistoryEntry { id: string; timestamp: string; action: string; performedBy: string; }

export interface Ticket {
  id: string;
  submissionKind: SubmissionKind;
  reportedByName: string;
  reportedByCountry: string;
  reportedByTitle: string;
  reportedByTeam: string;
  issueDateTime: string;
  systemAffected: SystemAffected;
  issueType: IssueType;
  requestType: RequestType;
  requestChannel: RequestChannel | '';
  description: string;
  customerNumber: string;
  campaignName: string;
  affectedScope: AffectedScope;
  affectedTeam: string;
  affectedAgent: string;
  stepsTaken: StepTaken[];
  errorMessage: string;
  screenshotDataUrl: string | null;
  screenshotName: string | null;
  status: TicketStatus;
  assignedTo: string | null;
  internalNotes: string;
  notes: string;
  history: TicketHistoryEntry[];
  createdAt: string;
  updatedAt: string;
  resolvedAt: string | null;
}

export type TicketFormData = Omit<Ticket, 'id' | 'status' | 'assignedTo' | 'internalNotes' | 'notes' | 'history' | 'createdAt' | 'updatedAt' | 'resolvedAt'>;

export const SYSTEM_OPTIONS: SystemAffected[] = ['uContact', 'Telephony', 'WhatsApp', 'Email', 'SMS', 'Dialer', 'IVR', 'Other'];
export const ISSUE_TYPE_OPTIONS: IssueType[] = ['Calls not going through', 'WhatsApp message not sending', 'Calls dropping', 'No audio', 'Agent unable to log in', 'Customer not receiving message', 'Campaign issue', 'Other'];
export const REQUEST_TYPE_OPTIONS: RequestType[] = ['New Dialer List', 'Other'];
export const REQUEST_CHANNEL_OPTIONS: RequestChannel[] = ['WhatsApp', 'Telephony', 'Email'];
export const STEPS_TAKEN_OPTIONS: StepTaken[] = ['Restarted browser', 'Refreshed system', 'Logged out and back in', 'Tried another number', 'Checked internet connection', 'Cleared cache and cookies', 'Other'];
export const STATUS_OPTIONS: TicketStatus[] = ['Open', 'In Progress', 'Resolved', 'Escalated', 'Closed'];
