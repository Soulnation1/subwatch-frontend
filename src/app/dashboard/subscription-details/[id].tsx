import Button from "@/components/ui/button";
import SubscriptionDetailsCard from "@/components/ui/subscription-details-card";
import { subscriptions } from "@/feature/home/data";
import { useColors } from "@/feature/theme/theme-store";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

const SubscriptionDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const subscription = subscriptions.find((item) => item.id === id);
  const colors = useColors();

  return (
    <View style={styles.detailsContainer}>
          <View style={styles.header}>
            <Button
                style={{ width: "25%" }}
                title="Back"
                icon="arrow-back"
                onPress={() => router.back()}
              />
              <Text style={[styles.subscriptionDetailsTitle, { color: colors.text }]}>
                Subscription Details
              </Text>
          </View>
       <View style={styles.info}>
          {subscription ? (
  <View
    style={{
      width: 52,
      height: 52,
      borderRadius: 14,
      marginBottom: 16,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: subscription.color,
    }}
  >
    <Ionicons name={subscription.icon} size={24} color="#fff" />
  </View>
) : null}
      <Text style={[styles.subscriptionName, { color: colors.text }]}>
        {subscription ? subscription.name : "Subscription not found"}
      </Text>
      {subscription ? (
        <Text
          style={[
            styles.status,
            { color: subscription.status === "active" ? "green" : "red" },
          ]}
        >
          {subscription.status}
        </Text>
      ) : null}
       </View>
      {subscription ? (
        <SubscriptionDetailsCard subscription={subscription} />
      ) : null}
      <View style={styles.removeButtonContainer}>
        <Button
          style={{ width: "100%" }}
          title="Remove Subscription"
          
          color={colors.danger}
          onPress={() => {
            // Handle subscription cancellation logic here
          }}
        />
      </View>
    
    </View>
  )
}

export default SubscriptionDetails


const styles = StyleSheet.create({
  removeButtonContainer: {
    marginTop: 24,
  },
 
  subscriptionName: {
    fontSize: 24,
    fontWeight: "bold",
  },
  info: {
    alignItems: "center",
    marginTop: 16,
  },
  status: {
    fontSize: 16,
    fontWeight: "semibold",
    marginVertical: 8,
    marginBottom: 24,
  },
  detailsContainer: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 22,
  },
  subscriptionDetailsTitle: {
    fontSize: 14,
    fontWeight: "bold",
    marginVertical: 16,
  
  },
});