import Card from "@/components/ui/card";
import ScreenHeader from "@/components/ui/screen-header";
import { subscriptions } from "@/feature/home/data";
import SubscriptionRow from "@/feature/home/subscription-row";
import { useColors } from "@/feature/theme/theme-store";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

const handleSubscriptionDetails = (subscriptionId: string) => {
  router.replace({
    pathname: "/dashboard/subscription-details/[id]",
    params: { id: subscriptionId },
  });
};

export default function Subscriptions() {
  const colors = useColors();

  return (
    <View style={styles.container}>
      <ScreenHeader title="Subscriptions" Button={{
        title: "Add",
        icon: <Ionicons name="add" size={20} color={colors.onPrimary} />,
        onPress: () => router.push("/add-subscription"),
        color: colors.onPrimary
      }} />
      <Text style={[styles.count, { color: colors.primary }]}>5 active subscriptions</Text>
      <Card>
                {subscriptions.slice(0, 5).map((subscription, index) => (
                  <SubscriptionRow
                    key={subscription.id}
                    subscription={subscription}
                    showDivider={index < subscriptions.slice(0, 5).length - 1}
                    onPress={() => handleSubscriptionDetails(subscription.id)}
                  />
                ))}
              </Card>
    </View>
  );
}




const styles = StyleSheet.create({
  container: { flex: 1 },
  count: {
    fontSize: 14,
  },
});
