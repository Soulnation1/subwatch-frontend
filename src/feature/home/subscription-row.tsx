import AppText from "@/components/ui/app-text";
import { spacing } from "@/styles/colors";
import { useCurrencyFormatter } from "@/feature/preferences/preferences-store";
import {
  billingSuffix,
  daysUntil,
  getSubscriptionVisual,
  renewalLabel,
} from "@/feature/subscriptions/helpers";
import type { Subscription } from "@/feature/subscriptions/types";
import { useColors } from "@/feature/theme/theme-store";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, View } from "react-native";

type Props = { subscription: Subscription; showDivider?: boolean; onPress?: () => void };

export default function SubscriptionRow({ subscription, showDivider, onPress }: Props) {
  const { name, amount, currency, billingCycle, intervalDays, category, nextBillingDate, status } =
    subscription;
  const statusColor = status === "ACTIVE" ? "#16A34A" : status === "PAUSED" ? "#F59E0B" : "#DC2626";
  const { icon, color } = getSubscriptionVisual(name, category);
  const colors = useColors();
  const formatMoney = useCurrencyFormatter();

  return (
    <Pressable
      onPress={onPress}
      style={[styles.row, showDivider && [styles.divider, { borderBottomColor: colors.border }]]}
    >
      <View style={[styles.logo, { backgroundColor: color }]}>
        <Ionicons name={icon} size={24} color="#fff" />
      </View>
      <View style={styles.info}>
        <AppText variant="title">{name}</AppText>
        <AppText variant="muted">{renewalLabel(daysUntil(nextBillingDate))}</AppText>
      </View>
      <View style={styles.price}>
        {status && (
          <View style={styles.status}>
            <View style={[styles.dot, { backgroundColor: statusColor }]} />
            <AppText variant="muted" color={statusColor} style={styles.statusText}>
              {status.toLowerCase()}
            </AppText>
          </View>
        )}
        <AppText variant="title">{formatMoney(amount, currency)}</AppText>
        <AppText variant="muted">{billingSuffix(billingCycle, intervalDays)}</AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingVertical: 14,
  },
  divider: { borderBottomWidth: 1 },
  logo: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  info: { flex: 1, gap: 2 },
  price: { alignItems: "flex-end", gap: 2 },
  status: { flexDirection: "row", alignItems: "center", gap: 4 },
  statusText: { fontSize: 12 },
  dot: { width: 8, height: 8, borderRadius: 4 },
});
