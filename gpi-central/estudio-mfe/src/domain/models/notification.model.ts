export type NotificationType = 'info' | 'success' | 'warning' | 'error';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message?: string;
  timestamp: number;
  duration?: number;
  read: boolean;
}

export interface NotificationEvent {
  type: NotificationType;
  title: string;
  message?: string;
  duration?: number;
}
