import { useColors } from "@/feature/theme/theme-store";
import { radius, spacing } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import { useEffect } from "react";
import { Pressable, StyleSheet } from "react-native";
import Animated, { FadeOutUp, SlideInUp } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { create } from "zustand";
import AppText from "./app-text";

export type ToastType = "success" | "error";

type ToastItem = { id: number; type: ToastType; message: string };

type ToastState = {
  toast: ToastItem | null;
  show: (type: ToastType, message: string) => void;
  hide: () => void;
};

const DURATION_MS = 3500;
let nextId = 1;

const useToastStore = create<ToastState>((set) => ({
  toast: null,
  show: (type, message) => set({ toast: { id: nextId++, type, message } }),
  hide: () => set({ toast: null }),
}));

// Callable from anywhere (screens, API handlers), not only components
export const toast = {
  success: (message: string) => useToastStore.getState().show("success", message),
  error: (message: string) => useToastStore.getState().show("error", message),
};

const SUCCESS_COLOR = "#16A34A";

// Mount once in the root layout
export default function Toast() {
  const item = useToastStore((s) => s.toast);
  const hide = useToastStore((s) => s.hide);
  const colors = useColors();
  const { top } = useSafeAreaInsets();

  useEffect(() => {
    if (!item) return;
    const timer = setTimeout(hide, DURATION_MS);
    return () => clearTimeout(timer);
  }, [item, hide]);

  if (!item) return null;

  const accent = item.type === "success" ? SUCCESS_COLOR : colors.danger;

  return (
    <Animated.View
      key={item.id}
      entering={SlideInUp.duration(250)}
      exiting={FadeOutUp.duration(200)}
      style={[styles.wrap, { top: top + spacing.sm }]}
      pointerEvents="box-none"
    >
      <Pressable
        onPress={hide}
        accessibilityRole="alert"
        accessibilityLabel={item.message}
        style={[styles.toast, { backgroundColor: colors.card, borderColor: accent }]}
      >
        <Ionicons
          name={item.type === "success" ? "checkmark-circle" : "close-circle"}
          size={22}
          color={accent}
        />
        <AppText variant="body" style={styles.message}>
          {item.message}
        </AppText>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: "absolute",
    left: spacing.md,
    right: spacing.md,
    zIndex: 100,
    alignItems: "center",
  },
  toast: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    maxWidth: 480,
    width: "100%",
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  message: { flex: 1, fontWeight: "600" },
});
