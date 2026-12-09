import Card from "@/components/ui/card";
import EmptyState from "@/components/ui/empty-state";
import ErrorState from "@/components/ui/error-state";
import Loader from "@/components/ui/loader";
import ScreenHeader from "@/components/ui/screen-header";
import SubscriptionRow from "@/feature/home/subscription-row";
import { isOverdue } from "@/feature/subscriptions/helpers";
import { useSubscriptions } from "@/feature/subscriptions/use-subscriptions";
import { useColors } from "@/feature/theme/theme-store";
import { router } from "expo-router";
import { useMemo } from "react";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View, RefreshControl, ScrollView } from "react-native";
import Button from "@/components/ui/button";


const handleSubscriptionDetails = (subscriptionId: string) => {
  router.replace({
    pathname: "/dashboard/subscription-details/[id]",
    params: { id: subscriptionId, from: "/dashboard/subscriptions" },
  });
};

export default function Subscriptions() {
  const colors = useColors();
  const { data: subscriptions, isPending, isError, error, refetch } = useSubscriptions();
  const activeCount = subscriptions?.filter((item) => item.status === "ACTIVE").length ?? 0;
  const sorted = useMemo(
    () =>
      [...(subscriptions ?? [])].sort(
        (a, b) => Number(isOverdue(b)) - Number(isOverdue(a)),
      ),
    [subscriptions],
  );

  return (
    <View style={{ flex: 1 }}>
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false} refreshControl={
      <RefreshControl
        refreshing={isPending}
        onRefresh={async () => {
          await refetch();
        }}
      />
    }>
      <ScreenHeader
        title="Subscriptions"
        Button={
          subscriptions && subscriptions.length > 0
            ? {
                title: "Add",
                icon: <Ionicons name="add" size={20} color={colors.onPrimary} />,
                onPress: () => router.push("/add-subscription"),
                color: colors.onPrimary,
              }
            : undefined
        }
      />
      {isPending ? (
        null
      ) : isError ? (
        <ErrorState message={error.message} onRetry={refetch} />
      ) : (
        <>
          <Text style={[styles.count, { color: colors.primary }]}>
            {activeCount} active {activeCount === 1 ? "subscription" : "subscriptions"}
          </Text>
          <Card>
            {subscriptions.length === 0 ? (
             <View>
               <EmptyState message="You haven't added any subscriptions yet" />
               <Button
                 title="Add Subscription"
                 onPress={() => router.push("/add-subscription")}
               />
             </View>
            ) : (
              sorted.map((subscription, index) => (
                <SubscriptionRow
                  key={subscription.id}
                  subscription={subscription}
                  showDivider={index < sorted.length - 1}
                  onPress={() => handleSubscriptionDetails(subscription.id)}
                />
              ))
            )}
          </Card>
        </>
      )}
    </ScrollView>
      {isPending && <Loader centered label="Loading subscriptions" />}
    </View>
  );
}




const styles = StyleSheet.create({
  container: { flex: 1 },
  count: {
    fontSize: 16,
    marginBottom: 12,
  },
});