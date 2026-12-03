import { radius, spacing } from "@/styles/colors";
import { useColors } from "@/feature/theme/theme-store";
import { Ionicons } from "@expo/vector-icons";
import { useState, type Ref } from "react";
import { Platform, Pressable, StyleSheet, TextInput, View, type TextInputInstance, type TextInputProps } from "react-native";
import AppText from "./app-text";

// Removes the browser's default focus ring on web inputs.
const noFocusRing = Platform.select({
  web: { outlineStyle: "none", outlineWidth: 0 },
}) as object;

type Props = TextInputProps & {
  label?: string;
  error?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  ref?: Ref<TextInputInstance>;
};

export default function Input({
  label,
  error,
  icon,
  ref,
  secureTextEntry,
  style,
  onFocus,
  onBlur,
  ...rest
}: Props) {
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(true);
  const colors = useColors();
  const isPassword = !!secureTextEntry;

  return (
    <View style={styles.field}>
      {label && (
        <AppText variant="body" style={styles.label}>
          {label}
        </AppText>
      )}
      <View
        style={[
          styles.box,
          { backgroundColor: colors.card, borderColor: colors.border },
          focused && { borderColor: colors.primary },
          error ? { borderColor: colors.danger } : null,
        ]}
      >
        {icon && <Ionicons name={icon} size={20} color={colors.text} />}
        <TextInput
          ref={ref}
          placeholderTextColor={colors.textMuted}
          accessibilityLabel={label ?? rest.placeholder}
          secureTextEntry={isPassword && hidden}
          style={[styles.input, { color: colors.text }, noFocusRing, style]}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          {...rest}
        />
        {isPassword && (
          <Pressable
            onPress={() => setHidden((h) => !h)}
            accessibilityRole="button"
            accessibilityLabel={hidden ? "Show password" : "Hide password"}
            hitSlop={8}
          >
            <Ionicons
              name={hidden ? "eye-off-outline" : "eye-outline"}
              size={20}
              color={colors.text}
            />
          </Pressable>
        )}
      </View>
      {error && (
        <AppText variant="muted" color={colors.danger}>
          {error}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: spacing.sm },
  label: { fontWeight: "700" },
  box: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 16,
  },
});
