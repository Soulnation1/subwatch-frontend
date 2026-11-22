import { colors, radius, spacing } from "@/styles/colors";
import { useState } from "react";
import { StyleSheet, TextInput, View, type TextInputProps } from "react-native";
import AppText from "./app-text";

type Props = TextInputProps & { label?: string; error?: string };

export default function Input({
  label,
  error,
  style,
  onFocus,
  onBlur,
  ...rest
}: Props) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.field}>
      {label && <AppText variant="muted">{label}</AppText>}
      <TextInput
        placeholderTextColor={colors.textMuted}
        accessibilityLabel={label}
        style={[
          styles.input,
          focused && styles.focused,
          error ? styles.error : null,
          style,
        ]}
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
      {error && (
        <AppText variant="muted" color={colors.danger}>
          {error}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: spacing.xs },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.text,
  },
  focused: { borderColor: colors.primary },
  error: { borderColor: colors.danger },
});
