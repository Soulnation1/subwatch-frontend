import { useColors } from "@/feature/theme/theme-store";
import { spacing } from "@/styles/colors";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import AppText from "./app-text";

export type Bar = { label: string; value: number; title?: string };

type Props = {
  bars: Bar[];
  selected: number;
  onSelect: (index: number) => void;
  formatValue: (value: number) => string;
  formatAxis: (value: number) => string;
  height?: number;
};

const AXIS_WIDTH = 44;
// Headroom above the tallest bar for the selected-value label.
const TOP_PAD = 20;
const UP_COLOR = "#DC2626";
const DOWN_COLOR = "#16A34A";

// Rounds the axis up to a readable step (1, 2, 2.5 or 5 × 10ⁿ) with ~4 gridlines.
const niceScale = (max: number) => {
  if (max <= 0) return { top: 0, ticks: [0] };
  const rough = max / 4;
  const magnitude = 10 ** Math.floor(Math.log10(rough));
  const norm = rough / magnitude;
  const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10) * magnitude;
  const top = step * Math.ceil(max / step);
  const ticks = Array.from({ length: Math.round(top / step) + 1 }, (_, i) => i * step);
  return { top, ticks };
};

export default function BarChart({
  bars,
  selected,
  onSelect,
  formatValue,
  formatAxis,
  height = 140,
}: Props) {
  const colors = useColors();
  const [plotWidth, setPlotWidth] = useState(0);
  const { top, ticks } = niceScale(Math.max(...bars.map((b) => b.value), 0));
  const barHeight = (value: number) =>
    top > 0 ? Math.max((value / top) * height, value > 0 ? 3 : 0) : 0;
  // Fall back to single-letter month labels when columns get too narrow.
  const columnWidth = bars.length ? plotWidth / bars.length : 0;
  const shortLabels = columnWidth > 0 && columnWidth < 24;

  const current = bars[selected];
  const previous = bars[selected - 1];

  return (
    <View style={styles.wrap}>
      {current && (
        <View style={styles.summary}>
          <AppText variant="muted" style={styles.summaryTitle}>
            {current.title ?? current.label}
          </AppText>
          <AppText variant="title" style={styles.summaryValue} numberOfLines={1}>
            {formatValue(current.value)}
          </AppText>
          <Change current={current} previous={previous} muted={colors.textMuted} />
        </View>
      )}

      <View style={styles.row}>
        <View style={[styles.axis, { height: height + TOP_PAD }]}>
          {ticks.map((tick) => (
            <AppText
              key={tick}
              variant="muted"
              numberOfLines={1}
              style={[styles.tick, { bottom: (top > 0 ? (tick / top) * height : 0) - 6 }]}
            >
              {formatAxis(tick)}
            </AppText>
          ))}
        </View>

        <View style={styles.flex}>
          <View
            style={[styles.plotArea, { height: height + TOP_PAD }]}
            onLayout={(e) => setPlotWidth(e.nativeEvent.layout.width)}
          >
            {ticks.map((tick) => (
              <View
                key={tick}
                style={[
                  styles.gridline,
                  {
                    bottom: top > 0 ? (tick / top) * height : 0,
                    backgroundColor: colors.border,
                    opacity: tick === 0 ? 1 : 0.6,
                  },
                ]}
              />
            ))}
            <View style={[styles.bars, { height }]}>
              {bars.map((bar, i) => {
                const isSelected = i === selected;
                const h = barHeight(bar.value);
                return (
                  <Pressable
                    key={`${bar.label}-${i}`}
                    onPress={() => onSelect(i)}
                    accessibilityRole="button"
                    accessibilityLabel={`${bar.title ?? bar.label}: ${formatValue(bar.value)}`}
                    accessibilityState={{ selected: isSelected }}
                    style={[styles.column, isSelected && styles.raised]}
                  >
                    {isSelected && (
                      <View style={[styles.pillWrap, { bottom: h + 4 }]} pointerEvents="none">
                        <AppText
                          numberOfLines={1}
                          style={[styles.pill, { color: colors.onPrimary, backgroundColor: colors.primary }]}
                        >
                          {formatAxis(bar.value)}
                        </AppText>
                      </View>
                    )}
                    <View
                      style={[
                        styles.bar,
                        {
                          height: h,
                          backgroundColor: isSelected ? colors.primary : `${colors.primary}55`,
                        },
                      ]}
                    />
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={styles.labels}>
            {bars.map((bar, i) => (
              <AppText
                key={`${bar.label}-${i}`}
                variant="muted"
                numberOfLines={1}
                style={[
                  styles.label,
                  i === selected && { color: colors.primary, fontWeight: "700" },
                ]}
              >
                {shortLabels ? bar.label.charAt(0) : bar.label}
              </AppText>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}

function Change({ current, previous, muted }: { current: Bar; previous?: Bar; muted: string }) {
  if (!previous) {
    return (
      <AppText variant="muted" style={styles.change}>
        This month · tap a bar to compare
      </AppText>
    );
  }
  const diff = current.value - previous.value;
  if (diff === 0) {
    return (
      <AppText style={[styles.change, { color: muted }]}>No change vs {previous.label}</AppText>
    );
  }
  const pct = previous.value > 0 ? ` ${Math.abs(Math.round((diff / previous.value) * 100))}%` : "";
  return (
    <AppText style={[styles.change, { color: diff > 0 ? UP_COLOR : DOWN_COLOR }]}>
      {diff > 0 ? "▲" : "▼"}
      {pct} vs {previous.label}
    </AppText>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.sm },
  summary: { gap: 2 },
  summaryTitle: { fontSize: 12 },
  summaryValue: { fontSize: 22, fontWeight: "800" },
  change: { fontSize: 12, fontWeight: "600" },
  row: { flexDirection: "row" },
  flex: { flex: 1, minWidth: 0 },
  axis: { width: AXIS_WIDTH, marginRight: 6 },
  tick: { position: "absolute", right: 0, left: 0, fontSize: 10, textAlign: "right" },
  plotArea: { justifyContent: "flex-end" },
  gridline: { position: "absolute", left: 0, right: 0, height: 1 },
  bars: { flexDirection: "row", alignItems: "flex-end", gap: 4 },
  column: { flex: 1, height: "100%", justifyContent: "flex-end" },
  bar: { width: "100%", borderTopLeftRadius: 4, borderTopRightRadius: 4 },
  raised: { zIndex: 1 },
  pillWrap: { position: "absolute", left: -30, right: -30, alignItems: "center" },
  pill: {
    fontSize: 10,
    fontWeight: "700",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    overflow: "hidden",
  },
  labels: { flexDirection: "row", gap: 4, marginTop: 4 },
  label: { flex: 1, textAlign: "center", fontSize: 10 },
});
