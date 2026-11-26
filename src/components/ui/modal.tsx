import { useColors } from "@/feature/theme/theme-store";
import { radius, spacing } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import { Modal as RNModal, Pressable, StyleSheet, View } from "react-native";
import AppText from "./app-text";
import Button from "./button";

type Props = {
  visible: boolean;
  type: "success" | "error";
  title: string;
  message?: string;
  buttonLabel?: string;
  onClose: () => void;
};

const SUCCESS_COLOR = "#16A34A";

export default function Modal({
  visible,
  type,
  title,
  message,
  buttonLabel = "OK",
  onClose,
}: Props) {
  const colors = useColors();
  const accent = type === "success" ? SUCCESS_COLOR : colors.danger;

  return (
    <RNModal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel="Dismiss">
        <Pressable
          onPress={() => {}}
          style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
        >
          <View style={[styles.iconWrap, { backgroundColor: accent + "1F" }]}>
            <Ionicons
              name={type === "success" ? "checkmark" : "close"}
              size={32}
              color={accent}
            />
          </View>
          <AppText variant="title" style={styles.center}>
            {title}
          </AppText>
          {message && (
            <AppText variant="body" color={colors.textMuted} style={styles.center}>
              {message}
            </AppText>
          )}
          <Button
            title={buttonLabel}
            variant="solid"
            color={colors.onPrimary}
            onPress={onClose}
            style={[styles.button, type === "error" && { backgroundColor: colors.danger }]}
          />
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
});
