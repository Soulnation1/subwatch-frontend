import Button from "@/components/ui/button";
import ErrorState from "@/components/ui/error-state";
import Loader from "@/components/ui/loader";
import Modal from "@/components/ui/modal";
import SubscriptionDetailsCard from "@/components/ui/subscription-details-card";
import { getSubscriptionVisual } from "@/feature/subscriptions/helpers";
import { toast } from "@/components/ui/toast";
import { useDeleteSubscription, useSubscription } from "@/feature/subscriptions/use-subscriptions";
import { useColors } from "@/feature/theme/theme-store";
import { ApiError } from "@/lib/api";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

const SubscriptionDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const { data: subscription, isPending, isError, error, refetch } = useSubscription(id);
  const deleteSubscription = useDeleteSubscription(id);
  const statusColor = subscription?.status === "ACTIVE" ? "#16A34A" : "red";
  const colors = useColors();
  const notFound = error instanceof ApiError && error.status === 404;
  const visual = subscription
    ? getSubscriptionVisual(subscription.name, subscription.category)
    : null;

  const remove = () =>
    deleteSubscription.mutate(undefined, {
      onSuccess: () => {
        toast.success("Subscription removed");
        router.replace("/dashboard/subscriptions");
      },
      onError: (e) =>
        toast.error(
          e instanceof ApiError ? e.message : "Something went wrong. Please try again.",
        ),
    });

  const confirmRemove = () => {
    if (deleteSubscription.isPending) return;
    setConfirmOpen(true);
  };

  return (
    <View style={styles.detailsContainer}>
      <Modal
        visible={confirmOpen}
        type="confirm"
        destructive
        title="Remove subscription?"
        message={`${subscription?.name ?? "This subscription"} will be permanently removed. This can't be undone.`}
        confirmLabel="Remove"
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          remove();
        }}
      />
          <View style={styles.header}>
            <Button
                style={{ width: "25%" }}
                title="Back"
                icon="arrow-back"
                onPress={() => router.replace("/dashboard/subscriptions")}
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
            <View style={styles.statusRow}>
              <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
              <Text style={[styles.status, { color: statusColor }]}>
                {subscription.status?.toLowerCase()}
              </Text>
            </View>
          </View>
          <SubscriptionDetailsCard subscription={subscription} />
          <View style={styles.removeButtonContainer}>
            <Button
              style={{ width: "100%" }}
              title="Edit"
              icon="create-outline"
              disabled={deleteSubscription.isPending}
              onPress={() =>
                router.push({ pathname: "/edit-subscription/[id]", params: { id } })
              }
            />
            <Button
              style={{ width: "100%" }}
              title="Remove Subscription"
              color={colors.danger}
              loading={deleteSubscription.isPending}
              onPress={confirmRemove}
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
    gap: 12,
  },
 
  subscriptionName: {
    fontSize: 24,
    fontWeight: "bold",
  },
  info: {
    alignItems: "center",
    marginTop: 16,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginVertical: 8,
    marginBottom: 24,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  status: {
    fontSize: 16,
    fontWeight: "semibold",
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