import AddButton from "@/components/ui/add-subscription-button";
import AppText from "@/components/ui/app-text";
import Card from "@/components/ui/card";
import Screen from "@/components/ui/screen";
import ScreenHeader from "@/components/ui/screen-header";
import SectionHeader from "@/components/ui/section-header";
import { subscriptions } from "@/feature/home/data";
import PaymentMetricsCard from "@/feature/home/payment-metrics";
import SubscriptionRow from "@/feature/home/subscription-row";
import SummaryCard from "@/feature/home/summary-card";
import { useColors } from "@/feature/theme/theme-store";
import universalStyles from "@/styles/shared";
import { router } from "expo-router";
import { useCallback, useState } from "react";
import { StyleSheet, View } from "react-native";

export default function Dashboard() {
  const colors = useColors();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  }, []);

  const handleSubscriptionDetails = (subscriptionId: string) => {
  router.push({
    pathname: "/dashboard/subscription-details/[id]",
    params: { id: subscriptionId },
  });
};
  return (
    <Screen refreshing={refreshing} onRefresh={onRefresh}>
    <View style={styles.dashboardHeader}>
       <ScreenHeader
     title="Dashboard"
    />
    </View>

      <View>
        <AppText variant="eyebrow">Your subscriptions</AppText>
        <AppText variant="heading">Your money, in focus.</AppText>
      </View>

      <SummaryCard amount="₦20,400" count={4} yearly="₦244,800" />

      <View style={[universalStyles.flexX, styles.metrics]}>
        <PaymentMetricsCard title="Active plans" value="4" />
        <PaymentMetricsCard title="Next payment" value="6" unit="days" />
      </View>

      <View>
        <SectionHeader
          title="Upcoming renewals"
          actionLabel="See all"
          actionHref="/dashboard/subscriptions"
        />
        <Card>
          {subscriptions.slice(0, 3).map((subscription, index) => (
            <SubscriptionRow
              key={subscription.id}
              subscription={subscription}
              showDivider={index < subscriptions.slice(0, 3).length - 1}
                                  onPress={() => handleSubscriptionDetails(subscription.id)}

              
            />
          ))}
        </Card>
      </View>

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
  
dashboardHeader:{
  flex:1,
  justifyContent:center,
  alignItems:center,

}

});
