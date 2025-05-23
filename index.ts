export type NotificationType = 'sms' | 'email';

export interface Reminder {
  id?: number;
  date: string;
  time: string;
  message: string;
  notificationType: NotificationType;
  contactInfo: string;
  created_at?: string;
}