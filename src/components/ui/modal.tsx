import { useColors } from "@/feature/theme/theme-store";
import { radius, spacing } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import { Modal as RNModal, Pressable, StyleSheet, useWindowDimensions, View } from "react-native";
import AppText from "./app-text";
import Button from "./button";

type Props = {
  visible: boolean;
  // "confirm" shows Cancel + confirm buttons; the others show a single button.
  type: "success" | "error" | "confirm";
  title: string;
  message?: string;
  buttonLabel?: string;
  onClose: () => void;
  onConfirm?: () => void;
  confirmLabel?: string;
  cancelLabel?: string;
  // Styles the confirm action in the danger colour (e.g. delete).
  destructive?: boolean;
};

const SUCCESS_COLOR = "#16A34A";

export default function Modal({
  visible,
  type,
  title,
  message,
  buttonLabel = "OK",
  onClose,
  onConfirm,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  destructive = false,
}: Props) {
  const colors = useColors();
  const { width } = useWindowDimensions();
  const isConfirm = type === "confirm";
  // Side-by-side buttons get too narrow for longer labels on phones.
  const stacked = width < 480;
  const accent =
    type === "success" ? SUCCESS_COLOR : type === "error" || destructive ? colors.danger : colors.primary;
  const iconName =
    type === "success"
      ? "checkmark"
      : type === "error"
        ? "close"
        : destructive
          ? "trash-outline"
          : null;

  return (
    <RNModal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel="Dismiss">
        <Pressable
          onPress={() => {}}
          style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
        >
          {iconName && (
            <View style={[styles.iconWrap, { backgroundColor: accent + "1F" }]}>
              <Ionicons name={iconName} size={32} color={accent} />
            </View>
          )}
          <AppText variant="title" style={styles.center}>
            {title}
          </AppText>
          {message && (
            <AppText variant="body" color={colors.textMuted} style={styles.center}>
              {message}
            </AppText>
          )}
          {isConfirm ? (
            <View style={[styles.actions, stacked && styles.actionsStacked]}>
              <Button title={cancelLabel} onPress={onClose} style={!stacked && styles.action} />
              <Button
                title={confirmLabel}
                variant="solid"
                color={colors.onPrimary}
                onPress={onConfirm}
                style={[!stacked && styles.action, { backgroundColor: accent }]}
              />
            </View>
          ) : (
            <Button
              title={buttonLabel}
              variant="solid"
              color={colors.onPrimary}
              onPress={onClose}
              style={[styles.button, type === "error" && { backgroundColor: colors.danger }]}
            />
          )}
        </Pressable>
      </Pressable>
    </RNModal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.lg,
  },
  card: {
    width: "100%",
    maxWidth: 380,
    alignItems: "center",
    gap: spacing.sm,
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
  },
  iconWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.sm,
  },
  center: { textAlign: "center" },
  button: { alignSelf: "stretch", marginTop: spacing.md },
  actions: { flexDirection: "row", alignSelf: "stretch", gap: spacing.sm, marginTop: spacing.md },
  // Primary action on top, Cancel below.
  actionsStacked: { flexDirection: "column-reverse" },
  action: { flex: 1 },
});
