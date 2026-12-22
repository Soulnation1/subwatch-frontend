import { api } from "@/lib/api";

export type AppNotification = {
  id: string;
  type: "RENEWAL_REMINDER";
  title: string;
  body: string;
  subscriptionId: string;
  readAt: string | null;
  createdAt: string;
};

export type NotificationsResult = {
  notifications: AppNotification[];
  unreadCount: number;
};

export const getNotifications = () => api<NotificationsResult>("/api/notifications");

export const markNotificationRead = (id: string) =>
  api(`/api/notifications/${id}/read`, { method: "PATCH" });

export const markAllNotificationsRead = () =>
  api("/api/notifications/read-all", { method: "POST" });

export const deleteNotification = (id: string) =>
  api(`/api/notifications/${id}`, { method: "DELETE" });

export const registerPushToken = (token: string, platform: "ios" | "android") =>
  api("/api/notifications/push-token", { method: "POST", body: { token, platform } });

export const unregisterPushToken = (token: string) =>
  api("/api/notifications/push-token", { method: "DELETE", body: { token } });
