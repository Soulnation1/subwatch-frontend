import Button from "@/components/ui/button";
import ErrorState from "@/components/ui/error-state";
import Loader from "@/components/ui/loader";
import SubscriptionDetailsCard from "@/components/ui/subscription-details-card";
import { getSubscriptionVisual } from "@/feature/subscriptions/helpers";
import { useSubscription } from "@/feature/subscriptions/use-subscriptions";
import { useColors } from "@/feature/theme/theme-store";
import { ApiError } from "@/lib/api";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

const SubscriptionDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: subscription, isPending, isError, error, refetch } = useSubscription(id);
  const colors = useColors();
  const notFound = error instanceof ApiError && error.status === 404;
  const visual = subscription
    ? getSubscriptionVisual(subscription.name, subscription.category)
    : null;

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
      {isPending ? (
        <Loader label="Loading subscription" />
      ) : isError ? (
        <ErrorState
          message={notFound ? "Subscription not found" : error.message}
          onRetry={notFound ? undefined : refetch}
        />
      ) : (
        <>
          <View style={styles.info}>
            <View
              style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                marginBottom: 16,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: visual?.color,
              }}
            >
              <Ionicons name={visual?.icon} size={24} color="#fff" />
            </View>
            <Text style={[styles.subscriptionName, { color: colors.text }]}>
              {subscription.name}
            </Text>
            <Text
              style={[
                styles.status,
                { color: subscription.status === "ACTIVE" ? "green" : "red" },
              ]}
            >
              {subscription.status?.toLowerCase()}
            </Text>
          </View>
          <SubscriptionDetailsCard subscription={subscription} />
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
        </>
      )}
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