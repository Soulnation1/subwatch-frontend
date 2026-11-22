import AppText from "@/components/ui/app-text";
import Card from "@/components/ui/card";
import { colors } from "@/styles/colors";
import { StyleSheet, View } from "react-native";

type Props = { amount: string; count: number; yearly: string };

export default function SummaryCard({ amount, count, yearly }: Props) {
  return (
    <Card variant="primary" style={styles.card}>
      <AppText variant="eyebrow" color={colors.onPrimary}>
        Monthly spending
      </AppText>
      <AppText style={styles.amount}>{amount}</AppText>
      <View>
        <AppText color={colors.onPrimary}>
          Across {count} subscriptions · {yearly}/year
        </AppText>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: 12, paddingVertical: 32 },
  amount: { fontSize: 48, fontWeight: "800", color: colors.onPrimary },
});
