import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  deleteNotification,
  getNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from "./notifications-api";

export const notificationKeys = { all: ["notifications"] as const };

const REFRESH_EVERY_MS = 60_000;

export const useNotifications = () =>
  useQuery({
    queryKey: notificationKeys.all,
    queryFn: getNotifications,
    refetchInterval: REFRESH_EVERY_MS,
  });

const useNotificationMutation = <TVariables = void>(
  mutationFn: (variables: TVariables) => Promise<unknown>,
) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: notificationKeys.all }),
  });
};

export const useMarkNotificationRead = () => useNotificationMutation(markNotificationRead);
export const useMarkAllNotificationsRead = () => useNotificationMutation(markAllNotificationsRead);
export const useDeleteNotification = () => useNotificationMutation(deleteNotification);
