import { colors, radius, spacing } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from "react-native";
import AppText from "./app-text";

type Props = {
  title?: string;
  onPress?: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
  iconPosition?: "left" | "right";
  variant?: "outline" | "plain";
  style?: StyleProp<ViewStyle>;
  color?: string;
  accessibilityLabel?: string;
};

export default function Button({
  title,
  onPress,
  icon,
  iconPosition = "left",
  variant = "outline",
  style,
  color = colors.primary,
  accessibilityLabel = title,
}: Props) {
  const iconEl = icon ? (
    <Ionicons name={icon} size={18} color={color} />
  ) : null;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        style,
        pressed && styles.pressed,
      ]}
    >
      {iconPosition === "left" && iconEl}
      {title ? (
        <AppText
          variant="title"
          color={color}
          style={variant === "plain" ? styles.plainLabel : styles.label}
        >
          {title}
        </AppText>
      ) : null}
      {iconPosition === "right" && iconEl}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
  },
  outline: {
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  plain: {
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
  },
  pressed: { opacity: 0.7 },
  label: { fontSize: 16 },
  plainLabel: { fontSize: 18, fontWeight: "600" },
});
