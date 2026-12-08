import { useColors } from "@/feature/theme/theme-store";
import { spacing } from "@/styles/colors";
import { StyleSheet, View } from "react-native";
import Svg, { Circle, G } from "react-native-svg";
import AppText from "./app-text";

export type DonutSlice = { label: string; value: number; color: string };

type Props = { slices: DonutSlice[]; size?: number; thickness?: number; label?: string };

export default function DonutChart({
  slices,
  size = 160,
  thickness = 22,
  label = "Spending by category chart",
}: Props) {
  const colors = useColors();
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <View style={styles.wrap}>
      <Svg width={size} height={size} accessibilityLabel={label}>
        <G>
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={colors.border}
            strokeWidth={thickness}
            fill="none"
          />
          {total > 0 &&
            slices.map((slice) => {
              const length = (slice.value / total) * circumference;
              const circle = (
                <Circle
                  key={slice.label}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  stroke={slice.color}
                  strokeWidth={thickness}
                  fill="none"
                  strokeDasharray={`${length} ${circumference - length}`}
                  strokeDashoffset={circumference / 4 - offset}
                />
              );
              offset += length;
              return circle;
            })}
        </G>
      </Svg>

      <View style={styles.legend}>
        {slices.map((slice) => (
          <View key={slice.label} style={styles.legendRow}>
            <View style={[styles.dot, { backgroundColor: slice.color }]} />
            <AppText variant="body" style={styles.legendLabel} numberOfLines={1}>
              {slice.label}
            </AppText>
            <AppText variant="body" style={styles.percent}>
              {total > 0 ? Math.round((slice.value / total) * 100) : 0}%
            </AppText>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: "center", gap: spacing.md },
  legend: { alignSelf: "stretch", gap: 6 },
  legendRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  dot: { width: 10, height: 10, borderRadius: 5 },
  legendLabel: { flex: 1, fontSize: 14 },
  percent: { fontSize: 14, fontWeight: "700" },
});
