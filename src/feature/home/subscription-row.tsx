import AppText from "@/components/ui/app-text";
import { toast } from "@/components/ui/toast";
import { spacing } from "@/styles/colors";
import { useCurrencyFormatter } from "@/feature/preferences/preferences-store";
import {
  billingSuffix,
  getSubscriptionVisual,
  isOverdue,
  OVERDUE_COLOR,
  subscriptionStatusColor,
  subscriptionStatusLabel,
} from "@/feature/subscriptions/helpers";
import type { Subscription } from "@/feature/subscriptions/types";
import { useRenewSubscription } from "@/feature/subscriptions/use-subscriptions";
import { useColors } from "@/feature/theme/theme-store";
import { ApiError } from "@/lib/api";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, View } from "react-native";

type Props = { subscription: Subscription; showDivider?: boolean; onPress?: () => void };

export default function SubscriptionRow({ subscription, showDivider, onPress }: Props) {
  const { id, name, amount, currency, billingCycle, intervalDays, category, status } =
    subscription;
  const overdue = isOverdue(subscription);
  const statusColor = subscriptionStatusColor(subscription);
  const { icon, color } = getSubscriptionVisual(name, category);
  const colors = useColors();
  const formatMoney = useCurrencyFormatter();
  const renew = useRenewSubscription(id);

  const markRenewed = () =>
    renew.mutate(undefined, {
      onSuccess: () => toast.success("Subscription renewed"),
      onError: (e) =>
        toast.error(e instanceof ApiError ? e.message : "Something went wrong. Please try again."),
    });

  return (
    <Pressable
      onPress={onPress}
      style={[styles.row, showDivider && [styles.divider, { borderBottomColor: colors.border }]]}
    >
      <View style={styles.header}>
        <View style={[styles.logo, { backgroundColor: color }]}>
          <Ionicons name={icon} size={24} color="#fff" />
        </View>
        <View style={styles.info}>
          <AppText variant="title" numberOfLines={2}>
            {name}
          </AppText>
          <AppText variant="muted" color={overdue ? OVERDUE_COLOR : undefined} numberOfLines={2}>
            {subscriptionStatusLabel(subscription)}
          </AppText>
          {overdue && (
            <Pressable
              onPress={markRenewed}
              disabled={renew.isPending}
              accessibilityRole="button"
              accessibilityLabel={`Mark ${name} as renewed`}
              style={renew.isPending && styles.busy}
            >
              <AppText variant="muted" color={colors.primary} style={styles.renew}>
                {renew.isPending ? "Renewing…" : "Mark as renewed"}
              </AppText>
            </Pressable>
          )}
        </View>
      </View>
      <View style={[styles.footer, { backgroundColor: `${colors.primary}12` }]}>
        <View
          accessibilityLabel={overdue ? "overdue" : status?.toLowerCase()}
          style={styles.statusGroup}
        >
          <View style={[styles.dot, { backgroundColor: statusColor }]} />
          <AppText variant="muted" color={statusColor} numberOfLines={1} style={styles.statusText}>
            {overdue ? "overdue" : status?.toLowerCase()}
          </AppText>
        </View>
        <View style={styles.priceGroup}>
          <AppText variant="title" numberOfLines={1} style={styles.amount}>
            {formatMoney(amount, currency)}
          </AppText>
          <AppText variant="muted" numberOfLines={1} style={styles.suffix}>
            {billingSuffix(billingCycle, intervalDays)}
          </AppText>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // Same structure for every row so long names/amounts never change its shape.
  row: { gap: 12, paddingVertical: 14 },
  header: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  divider: { borderBottomWidth: 1 },
  logo: {
    width: 52,
    height: 52,
    flexShrink: 0,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  info: { flex: 1, minWidth: 0, gap: 2 },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
    paddingVertical: 10,
    paddingHorizontal: spacing.md,
    borderRadius: 12,
  },
  statusGroup: { flexDirection: "row", alignItems: "center", gap: 8, flexShrink: 0 },
  statusText: { textTransform: "capitalize" },
  priceGroup: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "flex-end",
    gap: 6,
    flexShrink: 1,
    minWidth: 0,
  },
  amount: { flexShrink: 1, minWidth: 0, textAlign: "right" },
  suffix: { flexShrink: 0 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  renew: { fontWeight: "700", marginTop: 2 },
  busy: { opacity: 0.5 },
});
