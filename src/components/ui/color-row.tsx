import { useColors, useTextScale } from "@/feature/theme/theme-store";
import { Pressable, StyleSheet, View } from "react-native";
import AppText from "./app-text";

type Props = {
  label: string;
  value: string;
  onPress: () => void;
  showDivider?: boolean;
};

export default function ColorRow({ label, value, onPress, showDivider = true }: Props) {
  const colors = useColors();
  const scale = useTextScale();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${label}, ${value}. Tap to change`}
      style={({ pressed }) => [
        styles.row,
        showDivider && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
        pressed && styles.pressed,
      ]}
    >
      <AppText style={[styles.label, { fontSize: 15 * scale }]}>{label}</AppText>
      <AppText color={colors.textMuted} style={[styles.hex, { fontSize: 11 * scale }]}>
        {value}
      </AppText>
      <View style={[styles.swatch, { backgroundColor: value, borderColor: colors.text }]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    gap: 12,
  },
  pressed: { opacity: 0.7 },
  label: { flex: 1 },
  hex: { fontFamily: "monospace" },
  swatch: { width: 30, height: 30, borderRadius: 6, borderWidth: 1 },
});
