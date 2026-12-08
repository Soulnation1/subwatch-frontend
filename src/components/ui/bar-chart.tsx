import { useColors } from "@/feature/theme/theme-store";
import { spacing } from "@/styles/colors";
import { StyleSheet, View } from "react-native";
import AppText from "./app-text";

export type Bar = { label: string; value: number; highlight?: boolean };

type Props = { bars: Bar[]; height?: number; formatValue: (value: number) => string };

export default function BarChart({ bars, height = 140, formatValue }: Props) {
  const colors = useColors();
  const max = Math.max(...bars.map((b) => b.value), 0);

  return (
    <View style={styles.wrap}>
      <AppText variant="muted" style={styles.max}>
        Peak: {formatValue(max)}
      </AppText>
      <View style={[styles.plot, { height, borderBottomColor: colors.border }]}>
        {bars.map((bar) => (
          <View key={bar.label} style={styles.column}>
            <View
              accessibilityLabel={`${bar.label}: ${formatValue(bar.value)}`}
              style={[
                styles.bar,
                {
                  height: max > 0 ? Math.max((bar.value / max) * height, bar.value > 0 ? 3 : 0) : 0,
                  backgroundColor: bar.highlight ? colors.primary : `${colors.primary}80`,
                },
              ]}
            />
          </View>
        ))}
      </View>
      <View style={styles.labels}>
        {bars.map((bar) => (
          <AppText key={bar.label} variant="muted" style={styles.label}>
            {bar.label}
          </AppText>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.sm },
  max: { fontSize: 12 },
  plot: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 4,
    borderBottomWidth: 1,
  },
  column: { flex: 1, justifyContent: "flex-end" },
  bar: { width: "100%", borderTopLeftRadius: 4, borderTopRightRadius: 4 },
  labels: { flexDirection: "row", gap: 4 },
  label: { flex: 1, textAlign: "center", fontSize: 11 },
});
