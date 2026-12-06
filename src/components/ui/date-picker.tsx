import { useColors } from "@/feature/theme/theme-store";
import { radius, spacing } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker, { type DateTimePickerEvent } from "@react-native-community/datetimepicker";
import { createElement, useState } from "react";
import { Platform, Pressable, StyleSheet, View } from "react-native";
import AppText from "./app-text";

type Props = {
  label?: string;
  // YYYY-MM-DD
  value: string;
  onChange: (value: string) => void;
  minimumDate?: Date;
  disabled?: boolean;
  error?: string;
};

const toIsoDay = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;

// Parse as a local date so the picker shows the same day the user selected.
const fromIsoDay = (value: string) => {
  const [y, m, d] = value.split("-").map(Number);
  return y && m && d ? new Date(y, m - 1, d) : new Date();
};

const display = (value: string) =>
  value
    ? fromIsoDay(value).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Select a date";

export default function DatePicker({
  label,
  value,
  onChange,
  minimumDate,
  disabled,
  error,
}: Props) {
  const colors = useColors();
  const [open, setOpen] = useState(false);

  const handleChange = (event: DateTimePickerEvent, date?: Date) => {
    // Android closes its dialog itself; iOS stays open until toggled.
    if (Platform.OS === "android") setOpen(false);
    if (event.type === "set" && date) onChange(toIsoDay(date));
  };

  const borderColor = error ? colors.danger : colors.border;

  return (
    <View style={[styles.field, disabled && styles.disabled]}>
      {label && (
        <AppText variant="body" style={styles.label}>
          {label}
        </AppText>
      )}
      {Platform.OS === "web" ? (
        createElement("input", {
          type: "date",
          value,
          min: minimumDate ? toIsoDay(minimumDate) : undefined,
          disabled,
          onChange: (e: { target: { value: string } }) => onChange(e.target.value),
          style: {
            padding: "14px 16px",
            borderRadius: radius.md,
            border: `1px solid ${borderColor}`,
            backgroundColor: colors.card,
            color: colors.text,
            fontSize: 16,
          },
        })
      ) : (
        <>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={label}
            onPress={() => setOpen((o) => !o)}
            disabled={disabled}
            style={[styles.trigger, { backgroundColor: colors.card, borderColor }]}
          >
            <AppText>{display(value)}</AppText>
            <Ionicons name="calendar-outline" size={18} color={colors.textMuted} />
          </Pressable>
          {open && (
            <DateTimePicker
              value={fromIsoDay(value)}
              mode="date"
              display={Platform.OS === "ios" ? "inline" : "default"}
              minimumDate={minimumDate}
              onChange={handleChange}
            />
          )}
        </>
      )}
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
  disabled: { opacity: 0.5 },
  label: { fontWeight: "700" },
  trigger: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
  },
});
