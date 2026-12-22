import AppText from "@/components/ui/app-text";
import type { AppNotification } from "@/feature/notifications/notifications-api";
import { useMarkNotificationRead, useNotifications } from "@/feature/notifications/use-notifications";
import { useColors } from "@/feature/theme/theme-store";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useRef, useState } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

type Measurable = {
  measureInWindow: (cb: (x: number, y: number, width: number, height: number) => void) => void;
};

const SIZE = 40;
const PREVIEW_COUNT = 5;
const EDGE = 24;
const MAX_PANEL_WIDTH = 340;

export default function NotificationBell() {
  const colors = useColors();
  const { width } = useWindowDimensions();
  const { data } = useNotifications();
  const markRead = useMarkNotificationRead();
  const bellRef = useRef<Measurable | null>(null);
  const [panelTop, setPanelTop] = useState<number | null>(null);
  const unread = data?.unreadCount ?? 0;
  const open = panelTop !== null;

  const close = () => setPanelTop(null);

  // The panel is anchored under the bell, wherever the header sits on screen.
  const toggle = () => {
    if (open) return close();
    bellRef.current?.measureInWindow((_x, y, _w, height) => setPanelTop(y + height + 8));
  };

  const openNotification = (notification: AppNotification) => {
    if (!notification.readAt) markRead.mutate(notification.id);
    close();
    router.push("/dashboard/notifications");
  };

  const openAll = () => {
    close();
    router.push("/dashboard/notifications");
  };

  const preview = data?.notifications.slice(0, PREVIEW_COUNT) ?? [];

  return (
    <>
      <Pressable
        ref={(node) => {
          bellRef.current = node;
        }}
        onPress={toggle}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        accessibilityLabel={unread > 0 ? `Notifications, ${unread} unread` : "Notifications"}
        style={[styles.bell, { backgroundColor: colors.card, borderColor: colors.border }]}
      >
        <Ionicons
          name={unread > 0 ? "notifications" : "notifications-outline"}
          size={20}
          color={colors.text}
        />
        {unread > 0 && (
          <View style={[styles.badge, { backgroundColor: colors.danger }]}>
            <Text style={styles.badgeText}>{unread > 9 ? "9+" : unread}</Text>
          </View>
        )}
      </Pressable>

      <Modal visible={open} transparent animationType="fade" onRequestClose={close}>
        {/* Tapping anywhere outside the panel, including the bell, closes it. */}
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={close}
          accessibilityLabel="Close notifications"
        />
        <View
          style={[
            styles.panel,
            {
              top: panelTop ?? 0,
              width: Math.min(MAX_PANEL_WIDTH, width - EDGE * 2),
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          {preview.length === 0 ? (
            <AppText variant="muted" style={styles.empty}>
              No notifications yet
            </AppText>
          ) : (
            preview.map((notification, index) => {
              const isUnread = !notification.readAt;
              return (
                <Pressable
                  key={notification.id}
                  onPress={() => openNotification(notification)}
                  accessibilityRole="button"
                  accessibilityLabel={notification.title}
                  style={[
                    styles.item,
                    index > 0 && { borderTopWidth: 1, borderTopColor: colors.border },
                  ]}
                >
                  <View style={styles.itemText}>
                    <AppText
                      variant="body"
                      numberOfLines={1}
                      style={{ fontWeight: isUnread ? "700" : "500" }}
                    >
                      {notification.title}
                    </AppText>
                    <AppText variant="muted" numberOfLines={1}>
                      {notification.body}
                    </AppText>
                  </View>
                  {isUnread && <View style={[styles.dot, { backgroundColor: colors.primary }]} />}
                </Pressable>
              );
            })
          )}
          <Pressable
            onPress={openAll}
            accessibilityRole="button"
            style={[styles.footer, { borderTopColor: colors.border }]}
          >
            <AppText variant="muted" color={colors.primary}>
              See all notifications
            </AppText>
          </Pressable>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  bell: {
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -4,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    paddingHorizontal: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: { color: "#FFFFFF", fontSize: 11, fontWeight: "700" },
  panel: {
    position: "absolute",
    right: EDGE,
    borderWidth: 1,
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  item: { flexDirection: "row", alignItems: "center", gap: 8, padding: 14 },
  itemText: { flex: 1, gap: 2 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  empty: { padding: 20, textAlign: "center" },
  footer: { padding: 14, alignItems: "center", borderTopWidth: 1 },
});
