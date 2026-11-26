import AppText from "@/components/ui/app-text";
import Card from "@/components/ui/card";
import { useCurrencyFormatter } from "@/feature/preferences/preferences-store";
import { useColors } from "@/feature/theme/theme-store";
import { StyleSheet, View } from "react-native";

type Props = { amount: string; count: number; yearly: string };

export default function SummaryCard({ amount, count, yearly }: Props) {
  const colors = useColors();
  const formatMoney = useCurrencyFormatter();
  return (
    <Card variant="primary" style={styles.card}>
      <AppText variant="eyebrow" color={colors.onPrimary}>
        Monthly spending
      </AppText>
      <AppText style={styles.amount} color={colors.onPrimary}>{formatMoney(amount)}</AppText>
      <View>
        <AppText color={colors.onPrimary}>
          Across {count} subscriptions · {formatMoney(yearly)}/year
        </AppText>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: 12, paddingVertical: 32 },
  amount: { fontSize: 48, fontWeight: "800" },
});
