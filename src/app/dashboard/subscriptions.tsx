import AddButton from "@/components/ui/add-subscription-button";
import { colors, radius, spacing } from "@/styles/colors";
import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Subscriptions() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Subscriptions</Text>
        <AddButton
          accessibilityLabel="Add a subscription"
          color={colors.onPrimary}
          style={styles.add}
          onPress={() => router.push("/add-subscription")}
        />
      </View>
      <Text style={styles.count}>5 active subscriptions</Text>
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
