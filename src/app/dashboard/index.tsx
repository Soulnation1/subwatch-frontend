import AddButton from "@/components/ui/add-subscription-button";
import { Image } from "react-native";
import AppText from "@/components/ui/app-text";
import Card from "@/components/ui/card";
import EmptyState from "@/components/ui/empty-state";
import ErrorState from "@/components/ui/error-state";
import Loader from "@/components/ui/loader";
import Screen from "@/components/ui/screen";
import ScreenHeader from "@/components/ui/screen-header";
import SectionHeader from "@/components/ui/section-header";
import { useDashboard } from "@/feature/dashboard/use-dashboard";
import PaymentMetricsCard from "@/feature/home/payment-metrics";
import SubscriptionRow from "@/feature/home/subscription-row";
import SummaryCard from "@/feature/home/summary-card";
import type { Subscription } from "@/feature/subscriptions/types";
import universalStyles from "@/styles/shared";
import { router } from "expo-router";
import { StyleSheet, View } from "react-native";

export default function Dashboard() {
  const { data, isPending, isError, error, isRefetching, refetch } = useDashboard();

  const handleSubscriptionDetails = (subscriptionId: string) => {
    router.push({
      pathname: "/dashboard/subscription-details/[id]",
      params: { id: subscriptionId },
    });
  };

  const upcoming: Subscription[] = (data?.upcomingPayments ?? []).slice(0, 3).flatMap((payment) => {
    const plan = data?.activePlans.find((item) => item.id === payment.id);
    return plan ? [plan] : [];
  });

  return (
    <Screen refreshing={isRefetching} onRefresh={refetch}>
    <View>
       <ScreenHeader
       avatar={<Image source={{ uri: data?.user?.avatarUrl || `${data?.user?.fullName?.split(" ")[0]}` }} style={{ width: 40, height: 40, borderRadius: 20 }} />}
     title={`Dear, ${data?.user?.fullName?.split(" ")[0] ?? ""}`}
    />
      <AppText variant="title">Monitor your subscriptions</AppText>
    </View>

      {isPending ? (
        <Loader label="Loading your dashboard" />
      ) : isError ? (
        <ErrorState message={error.message} onRetry={refetch} />
      ) : (
        <>
          <SummaryCard
            amount={data.monthlySpend}
            currency={data.user.currency}
            count={data.activeSubscriptions}
            yearly={data.monthlySpend * 12}
          />

          <View style={[universalStyles.flexX, styles.metrics]}>
            <PaymentMetricsCard title="Active plans" value={String(data.activeSubscriptions)} />
            <PaymentMetricsCard
              title="Next payment"
              value={data.nextPayment ? String(data.nextPayment.daysRemaining) : "—"}
              unit={data.nextPayment ? "days" : undefined}
            />
          </View>

          <View>
            <SectionHeader
              title="Upcoming renewals"
              actionLabel="See all"
              actionHref="/dashboard/subscriptions"
            />
            <Card>
              {upcoming.length === 0 ? (
                <EmptyState message="No upcoming renewals" />
              ) : (
                upcoming.map((subscription, index) => (
                  <SubscriptionRow
                    key={subscription.id}
                    subscription={subscription}
                    showDivider={index < upcoming.length - 1}
                    onPress={() => handleSubscriptionDetails(subscription.id)}
                  />
                ))
              )}
            </Card>
          </View>
        </>
      )}

      <AddButton
        title="Add a subscription"
        onPress={() => router.push("/add-subscription")}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  metrics: { 
    gap: 12 
  },
});
