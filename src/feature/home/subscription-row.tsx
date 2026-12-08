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
      <View style={[styles.logo, { backgroundColor: color }]}>
        <Ionicons name={icon} size={24} color="#fff" />
      </View>
      <View style={styles.info}>
        <AppText variant="title">{name}</AppText>
        <AppText variant="muted" color={overdue ? OVERDUE_COLOR : undefined}>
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
      <View style={styles.price}>
        {status && (
          <View
            accessibilityLabel={overdue ? "overdue" : status.toLowerCase()}
            style={[styles.dot, { backgroundColor: statusColor }]}
          />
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
  dot: { width: 5, height: 5, borderRadius: 4 },
  renew: { fontWeight: "700", marginTop: 2 },
  busy: { opacity: 0.5 },
});
