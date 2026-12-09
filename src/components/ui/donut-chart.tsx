import { useColors } from "@/feature/theme/theme-store";
import { spacing } from "@/styles/colors";
import { type GestureResponderEvent, Pressable, StyleSheet, View } from "react-native";
import Svg, { Circle, G } from "react-native-svg";
import AppText from "./app-text";

export type DonutSlice = { label: string; value: number; color: string };

type Props = {
  slices: DonutSlice[];
  selected: number | null;
  onSelect: (index: number | null) => void;
  formatValue: (value: number) => string;
  centerLabel?: string;
  size?: number;
  thickness?: number;
  label?: string;
};

// Extra stroke width that makes the selected segment "pop".
const POP = 6;

export default function DonutChart({
  slices,
  selected,
  onSelect,
  formatValue,
  centerLabel = "Total",
  size = 160,
  thickness = 22,
  label = "Spending by category chart",
}: Props) {
  const colors = useColors();
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  const radius = (size - thickness - POP) / 2;
  const circumference = 2 * Math.PI * radius;
  const percent = (value: number) => (total > 0 ? Math.round((value / total) * 100) : 0);
  const toggle = (index: number) => onSelect(index === selected ? null : index);
  const active = selected !== null ? slices[selected] : undefined;
  let offset = 0;

  // Map a tap to a segment by its angle from 12 o'clock; tapping the hole clears the selection.
  const handlePress = (e: GestureResponderEvent) => {
    // Web mouse clicks have no locationX/Y; the DOM event's offsetX/Y is the equivalent.
    const event = e.nativeEvent as GestureResponderEvent["nativeEvent"] & {
      offsetX?: number;
      offsetY?: number;
    };
    const dx = (event.locationX ?? event.offsetX ?? 0) - size / 2;
    const dy = (event.locationY ?? event.offsetY ?? 0) - size / 2;
    const distance = Math.hypot(dx, dy);
    const half = (thickness + POP) / 2 + 4;
    if (distance < radius - half) return onSelect(null);
    if (distance > radius + half || total <= 0) return;
    let angle = Math.atan2(dx, -dy);
    if (angle < 0) angle += 2 * Math.PI;
    let fraction = angle / (2 * Math.PI);
    const index = slices.findIndex((slice) => (fraction -= slice.value / total) < 0);
    if (index >= 0) toggle(index);
  };

  return (
    <View style={styles.wrap}>
      <Pressable onPress={handlePress} style={{ width: size, height: size }} accessible={false}>
        {/* Taps are handled by the wrapper so coordinates are relative to it on every platform. */}
        <View pointerEvents="none">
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
              slices.map((slice, i) => {
                const length = (slice.value / total) * circumference;
                const dimmed = selected !== null && selected !== i;
                const circle = (
                  <Circle
                    key={slice.label}
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke={slice.color}
                    strokeWidth={selected === i ? thickness + POP : thickness}
                    strokeOpacity={dimmed ? 0.3 : 1}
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
        </View>
        <View
          pointerEvents="none"
          style={[styles.center, { padding: thickness + POP + 4 }]}
        >
          <AppText variant="muted" numberOfLines={1} style={styles.centerLabel}>
            {active ? active.label : centerLabel}
          </AppText>
          <AppText variant="title" numberOfLines={1} style={styles.centerValue}>
            {formatValue(active ? active.value : total)}
          </AppText>
          {active && (
            <AppText variant="muted" style={styles.centerLabel}>
              {percent(active.value)}%
            </AppText>
          )}
        </View>
      </Pressable>

      <View style={styles.legend}>
        {slices.map((slice, i) => {
          const isSelected = selected === i;
          return (
            <Pressable
              key={slice.label}
              onPress={() => toggle(i)}
              accessibilityRole="button"
              accessibilityLabel={`${slice.label}: ${formatValue(slice.value)}, ${percent(slice.value)}%`}
              accessibilityState={{ selected: isSelected }}
              style={[
                styles.legendRow,
                isSelected && { backgroundColor: `${slice.color}1F` },
                selected !== null && !isSelected && styles.dimmed,
              ]}
            >
              <View style={[styles.dot, { backgroundColor: slice.color }]} />
              <AppText variant="body" style={styles.legendLabel} numberOfLines={1}>
                {slice.label}
              </AppText>
              <AppText variant="muted" style={styles.legendValue} numberOfLines={1}>
                {formatValue(slice.value)}
              </AppText>
              <AppText variant="body" style={styles.percent}>
                {percent(slice.value)}%
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: "center", gap: spacing.md },
  center: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  centerLabel: { fontSize: 12, textAlign: "center" },
  centerValue: { fontSize: 16, fontWeight: "800", textAlign: "center" },
  legend: { alignSelf: "stretch", gap: 2 },
  legendRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    paddingVertical: 6,
    paddingHorizontal: spacing.sm,
    borderRadius: 10,
  },
  dimmed: { opacity: 0.5 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  legendLabel: { flex: 1, minWidth: 0, fontSize: 14 },
  legendValue: { fontSize: 13, maxWidth: "40%" },
  percent: { fontSize: 14, fontWeight: "700", minWidth: 36, textAlign: "right" },
});
