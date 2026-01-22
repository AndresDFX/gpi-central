import { makeAutoObservable } from 'mobx';
import { Notification, NotificationEvent, NotificationType } from '../models/notification.model';

class NotificationStore {
  private _notifications: Notification[] = [];
  private _history: Notification[] = [];
  private _maxHistory: number = 50;

  constructor() {
    makeAutoObservable(this);
  }

  get notifications(): Notification[] {
    return [...this._notifications].sort((a, b) => b.timestamp - a.timestamp);
  }

  get unreadCount(): number {
    return this._notifications.filter((n) => !n.read).length;
  }

  get history(): Notification[] {
    return [...this._history].sort((a, b) => b.timestamp - a.timestamp);
  }

  get hasUnread(): boolean {
    return this.unreadCount > 0;
  }

  notify(event: NotificationEvent): string {
    const id = crypto.randomUUID();
    const notification: Notification = {
      id,
      type: event.type,
      title: event.title,
      message: event.message,
      timestamp: Date.now(),
      duration: event.duration ?? 5000,
      read: false,
    };

    this._notifications.unshift(notification);
    this._history.unshift(notification);

    if (this._history.length > this._maxHistory) {
      this._history = this._history.slice(0, this._maxHistory);
    }

    if (notification.duration && notification.duration > 0) {
      setTimeout(() => {
        this.dismiss(id);
      }, notification.duration);
    }

    return id;
  }

  info(title: string, message?: string): string {
    return this.notify({ type: 'info', title, message });
  }

  success(title: string, message?: string): string {
    return this.notify({ type: 'success', title, message });
  }

  warning(title: string, message?: string): string {
    return this.notify({ type: 'warning', title, message });
  }

  error(title: string, message?: string): string {
    return this.notify({ type: 'error', title, message });
  }

  dismiss(id: string): void {
    this._notifications = this._notifications.filter((n) => n.id !== id);
  }

  markAsRead(id: string): void {
    const notification = this._notifications.find((n) => n.id === id);
    if (notification) {
      notification.read = true;
    }
  }

  markAllAsRead(): void {
    this._notifications.forEach((n) => {
      n.read = true;
    });
  }

  clearAll(): void {
    this._notifications = [];
  }

  clearHistory(): void {
    this._history = [];
  }

  getById(id: string): Notification | undefined {
    return this._notifications.find((n) => n.id === id);
  }
}

export const notificationStore = new NotificationStore();
