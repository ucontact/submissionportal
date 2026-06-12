export type UserRole = 'lead' | 'manager';

export interface User {
  name: string;
  email: string;
  country: string;
  title: string;
  role: UserRole;
  accountId: string;
}
