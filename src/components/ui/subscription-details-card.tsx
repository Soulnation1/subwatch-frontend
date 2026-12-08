import type { Subscription } from '@/feature/subscriptions/types'
import { billingCycleText, formatDate, isOverdue, OVERDUE_COLOR } from '@/feature/subscriptions/helpers'
import { useCurrencyFormatter } from '@/feature/preferences/preferences-store'
import { useColors } from '@/feature/theme/theme-store'
import { StyleSheet, View } from 'react-native'
import AppText from './app-text'

const renewalValue = (subscription: Subscription) => {
  if (subscription.status === "CANCELLED") return "—"
  if (subscription.status === "PAUSED") return "Paused"
  return formatDate(subscription.nextBillingDate)
}

const SubscriptionDetailsCard = ({ subscription }: { subscription: Subscription }) => {
  const colors = useColors()
  const formatMoney = useCurrencyFormatter()
  const rows: { label: string; value: string; color?: string }[] = [
    { label: "Cost", value: formatMoney(subscription.amount, subscription.currency) },
    { label: "Billing Cycle", value: billingCycleText(subscription.billingCycle, subscription.intervalDays) },
    { label: "Category", value: subscription.category },
    {
      label: "Next Renewal Date",
      value: renewalValue(subscription),
      color: isOverdue(subscription) ? OVERDUE_COLOR : undefined,
    },
    ...(subscription.lastRenewedAt
      ? [{ label: "Last Renewed", value: formatDate(subscription.lastRenewedAt) }]
      : []),
  ]

  return (
    <View style={[styles.subscriptionDetailsCard, { backgroundColor: colors.card, shadowColor: colors.primary }]}>
      {rows.map(({ label, value, color }) => (
        <View key={label} style={styles.subscriptionDetailItem}>
          <AppText variant="body" style={styles.subscriptionLabel}>{label}</AppText>
          <AppText variant="body" color={color} style={styles.subscriptionValue} numberOfLines={2}>
            {value}
          </AppText>
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  subscriptionDetailsCard: {
    padding: 10,
    borderRadius: 14,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  subscriptionLabel: {
    flexShrink: 0,
  },
  subscriptionValue: {
    fontSize: 14,
    fontWeight: "bold",
    flexShrink: 1,
    minWidth: 0,
    textAlign: "right",
  },
  subscriptionDetailItem: {
    marginBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
})

export default SubscriptionDetailsCard
