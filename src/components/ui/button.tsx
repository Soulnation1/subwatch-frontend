import { radius, spacing } from "@/styles/colors";
import { useColors } from "@/feature/theme/theme-store";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from "react-native";
import AppText from "./app-text";

type Props = {
  title?: string;
  onPress?: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
  iconPosition?: "left" | "right";
  variant?: "outline" | "plain" | "solid";
  style?: StyleProp<ViewStyle>;
  color?: string;
  accessibilityLabel?: string;
  disabled?: boolean;
};

export default function Button({
  title,
  onPress,
  icon,
  iconPosition = "left",
  variant = "outline",
  style,
  color,
  accessibilityLabel = title,
  disabled = false,
}: Props) {
  const colors = useColors();
  const labelColor = color ?? colors.primary;
  const tint = variant === "solid" || !title ? colors.onPrimary : colors.primary;
  const iconEl = icon ? <Ionicons name={icon} size={18} color={tint} /> : null;
  const variantStyle = {
    outline: { borderColor: colors.border, backgroundColor: colors.card },
    plain: null,
    solid: { backgroundColor: colors.primary },
  }[variant];

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        variantStyle,
        style,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      {iconPosition === "left" && iconEl}
      {title ? (
        <AppText
          variant="title"
          color={labelColor}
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
  },
  plain: {
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
  },
  solid: {
    paddingVertical: spacing.md,
    borderRadius: radius.md,
  },
  pressed: { opacity: 0.7 },
  disabled: { opacity: 0.5 },
  label: { fontSize: 16 },
  plainLabel: { fontSize: 18, fontWeight: "600" },
});
