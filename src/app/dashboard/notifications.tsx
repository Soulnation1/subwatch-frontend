import AppText from "@/components/ui/app-text";
import Card from "@/components/ui/card";
import EmptyState from "@/components/ui/empty-state";
import ErrorState from "@/components/ui/error-state";
import HeaderPlusBackButton from "@/components/ui/header-plus-back-button";
import Loader from "@/components/ui/loader";
import Screen from "@/components/ui/screen";
import type { AppNotification } from "@/feature/notifications/notifications-api";
import {
  useDeleteNotification,
  useMarkAllNotificationsRead,
  useMarkNotificationRead,
  useNotifications,
} from "@/feature/notifications/use-notifications";
import { useColors } from "@/feature/theme/theme-store";
import { spacing } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";

const goBack = () => {
  if (router.canGoBack()) router.back();
  else router.replace("/dashboard");
};

const timeAgo = (iso: string) => {
  const minutes = Math.floor((Date.now() - new Date(iso).getTime()) / 60_000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return days < 7 ? `${days}d ago` : new Date(iso).toLocaleDateString();
};

function NotificationRow({ notification }: { notification: AppNotification }) {
  const colors = useColors();
  const markRead = useMarkNotificationRead();
  const remove = useDeleteNotification();
  const unread = !notification.readAt;

  const open = () => {
    if (unread) markRead.mutate(notification.id);
    router.push({
      pathname: "/dashboard/subscription-details/[id]",
      params: { id: notification.subscriptionId, from: "/dashboard/notifications" },
    });
  };

  return (
    <Card style={[styles.row, unread && { borderColor: colors.primary }]}>
      <Pressable
        onPress={open}
        accessibilityRole="button"
        accessibilityLabel={notification.title}
        style={styles.content}
      >
        <View style={[styles.icon, { backgroundColor: `${colors.primary}1A` }]}>
          <Ionicons name="alarm-outline" size={20} color={colors.primary} />
        </View>
        <View style={styles.text}>
          <AppText variant="title" style={unread ? undefined : { fontWeight: "500" }}>
            {notification.title}
          </AppText>
          <AppText variant="muted">{notification.body}</AppText>
          <AppText variant="muted" style={styles.time}>
            {timeAgo(notification.createdAt)}
          </AppText>
        </View>
        {unread && <View style={[styles.dot, { backgroundColor: colors.primary }]} />}
      </Pressable>
      <Pressable
        onPress={() => remove.mutate(notification.id)}
        accessibilityRole="button"
        accessibilityLabel="Dismiss notification"
        hitSlop={8}
      >
        <Ionicons name="close" size={18} color={colors.textMuted} />
      </Pressable>
    </Card>
  );
}

export default function Notifications() {
  const colors = useColors();
  const { data, isPending, isError, error, isRefetching, refetch } = useNotifications();
  const markAll = useMarkAllNotificationsRead();
  const unread = data?.unreadCount ?? 0;

  return (
    <View style={{ flex: 1 }}>
      <Screen refreshing={isRefetching} onRefresh={refetch}>
        <HeaderPlusBackButton
          title="Notifications"
          icon="arrow-back"
          buttonTitle="Back"
          buttonOnPress={goBack}
        />

        {isError ? (
          <ErrorState message={error.message} onRetry={refetch} />
        ) : data ? (
          <>
            {unread > 0 && (
              <Pressable
                onPress={() => markAll.mutate()}
                disabled={markAll.isPending}
                accessibilityRole="button"
                style={styles.markAll}
              >
                <AppText variant="muted" color={colors.primary}>
                  Mark all as read
                </AppText>
              </Pressable>
            )}
            {data.notifications.length === 0 ? (
              <EmptyState message="No notifications yet. We'll remind you before your subscriptions renew." />
            ) : (
              data.notifications.map((notification) => (
                <NotificationRow key={notification.id} notification={notification} />
              ))
            )}
          </>
        ) : null}
      </Screen>
      {isPending && <Loader centered label="Loading notifications" />}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "flex-start", gap: spacing.sm },
  content: { flex: 1, flexDirection: "row", alignItems: "flex-start", gap: spacing.sm },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  text: { flex: 1, gap: 2 },
  time: { marginTop: 4, fontSize: 12 },
  dot: { width: 8, height: 8, borderRadius: 4, marginTop: 6 },
  markAll: { alignSelf: "flex-end" },
});
