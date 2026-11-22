import AppText from "@/components/ui/app-text";
import Card from "@/components/ui/card";
import { colors } from "@/styles/colors";
import { StyleSheet, View } from "react-native";

type Props = { title: string; value: string; unit?: string };

export default function PaymentMetricsCard({ title, value, unit }: Props) {
  return (
    <Card style={styles.card}>
      <AppText variant="muted">{title}</AppText>
      <View style={styles.valueRow}>
        <AppText style={styles.value}>{value}</AppText>
        {unit && <AppText style={styles.unit}>{unit}</AppText>}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, gap: 8 },
  valueRow: { flexDirection: "row", alignItems: "baseline", gap: 6 },
  value: { fontSize: 36, fontWeight: "800", color: colors.text },
  unit: { fontSize: 18, fontWeight: "700", color: colors.text },
});
