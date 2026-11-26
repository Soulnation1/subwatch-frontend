import AddButton from "@/components/ui/add-subscription-button";
import Card from "@/components/ui/card";
import ScreenHeader from "@/components/ui/screen-header";
import { subscriptions } from "@/feature/home/data";
import SubscriptionRow from "@/feature/home/subscription-row";
import { colors, radius, spacing } from "@/styles/colors";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";




const handleSubscriptionDetails = (subscriptionId: string) => {
  router.push({
    pathname: "/dashboard/subscription-details/[id]",
    params: { id: subscriptionId },
  });
};

export default function Subscriptions() {
  return (
    <View style={styles.container}>
      <ScreenHeader title="Subscriptions" Button={{
        title: "Add",
        icon: <Ionicons name="add" size={20} color={colors.onPrimary} />,
        onPress: () => router.push("/add-subscription"),
        color: colors.onPrimary
      }} />
      <Text style={styles.count}>5 active subscriptions</Text>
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
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: colors.text,
  },
  count: {
    fontSize: 14,
    color: colors.primary,
  },
  add: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    paddingVertical: 0,
    paddingHorizontal: 0,
  },
});
