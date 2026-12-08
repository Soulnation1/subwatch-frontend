import AppText from "@/components/ui/app-text";
import Card from "@/components/ui/card";
import { OVERDUE_COLOR } from "@/feature/subscriptions/helpers";
import { Pressable, StyleSheet, View } from "react-native";

type Props = {
  title: string;
  value: string;
  unit?: string;
  // Small red warning under the value; pressable when onNotePress is set.
  note?: string;
  onNotePress?: () => void;
};

export default function PaymentMetricsCard({ title, value, unit, note, onNotePress }: Props) {
  return (
    <Card style={styles.card}>
      <AppText variant="muted">{title}</AppText>
      <View style={styles.valueRow}>
        <AppText
          style={styles.value}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.5}
        >
          {value}
        </AppText>
        {unit && <AppText style={styles.unit}>{unit}</AppText>}
      </View>
      {note && (
        <Pressable
          onPress={onNotePress}
          disabled={!onNotePress}
          accessibilityRole={onNotePress ? "link" : undefined}
        >
          <AppText variant="muted" color={OVERDUE_COLOR} style={styles.note}>
            {note}
          </AppText>
        </Pressable>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, minWidth: 0, gap: 8 },
  valueRow: { flexDirection: "row", alignItems: "baseline", gap: 6, minWidth: 0 },
  value: { fontSize: 36, fontWeight: "800", flexShrink: 1, minWidth: 0 },
  unit: { fontSize: 18, fontWeight: "700", flexShrink: 0 },
  note: { fontSize: 13, fontWeight: "700" },
});
