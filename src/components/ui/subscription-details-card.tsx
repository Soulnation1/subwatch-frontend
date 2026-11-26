import { Subscription } from '@/feature/home/subscription-row'
import { StyleSheet, Text, View } from 'react-native'

const SubscriptionDetailsCard = ({ subscription }: { subscription: Subscription }) => {
  return (
    <View style={styles.subscriptionDetailsCard}>
        <View style={styles.subscriptionDetailItem}>
          <Text>cost</Text>
          <Text style={styles.subscriptionValue}>
            {subscription ? subscription.cost : "Subscription not found"}
          </Text>
        </View>
        <View style={styles.subscriptionDetailItem}>
          <Text>Billing Cycle</Text>
          <Text style={styles.subscriptionValue}>
            {subscription ? subscription.billingCycle : "Subscription not found"}
          </Text>
        </View>
        <View style={styles.subscriptionDetailItem}>
          <Text>Category</Text>
          <Text style={styles.subscriptionValue}>
            {subscription ? subscription.category : "Subscription not found"}
          </Text>
        </View>
        <View style={styles.subscriptionDetailItem}>
          <Text>Next Renewal Date</Text>
          <Text style={styles.subscriptionValue}>
            {subscription ? subscription.nextRenewalDate : "Subscription not found"}
          </Text>
        </View>
    </View>
  )
}

const styles = StyleSheet.create({
  subscriptionDetailsCard: {
    padding: 10,
    borderRadius: 14,
    backgroundColor: "#fff",
    shadowColor: "#92fa8e",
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