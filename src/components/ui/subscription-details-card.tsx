import type { Subscription } from '@/feature/subscriptions/types'
import { billingCycleText, formatDate } from '@/feature/subscriptions/helpers'
import { useCurrencyFormatter } from '@/feature/preferences/preferences-store'
import { useColors } from '@/feature/theme/theme-store'
import { StyleSheet, View } from 'react-native'
import AppText from './app-text'

const SubscriptionDetailsCard = ({ subscription }: { subscription: Subscription }) => {
  const colors = useColors()
  const formatMoney = useCurrencyFormatter()
  const rows = [
    { label: "Cost", value: formatMoney(subscription.amount, subscription.currency) },
    { label: "Billing Cycle", value: billingCycleText(subscription.billingCycle, subscription.intervalDays) },
    { label: "Category", value: subscription.category },
    { label: "Next Renewal Date", value: formatDate(subscription.nextBillingDate) },
  ]

  return (
    <View style={[styles.subscriptionDetailsCard, { backgroundColor: colors.card, shadowColor: colors.primary }]}>
      {rows.map(({ label, value }) => (
        <View key={label} style={styles.subscriptionDetailItem}>
          <AppText variant="body">{label}</AppText>
          <AppText variant="body" style={styles.subscriptionValue}>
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
  subscriptionValue: {
    fontSize: 14,
    fontWeight: "bold",
  },
  subscriptionDetailItem: {
    marginBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
})

export default SubscriptionDetailsCard
