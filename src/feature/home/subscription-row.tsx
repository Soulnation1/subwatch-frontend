import AppText from "@/components/ui/app-text";
import { spacing } from "@/styles/colors";
import { useCurrencyFormatter } from "@/feature/preferences/preferences-store";
import { useColors } from "@/feature/theme/theme-store";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, View } from "react-native";

export type Subscription = {
  id: string;
  name: string;
  cost: string;
  daysLeft: number;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  status: "active" | "inactive";
  billingCycle: "Monthly" | "Yearly";
  category: string;
  nextRenewalDate: string;
};

type Props = { subscription: Subscription; showDivider?: boolean; onPress?: () => void };

export default function SubscriptionRow({ subscription, showDivider, onPress }: Props) {
  const { name, cost, daysLeft, icon, color, billingCycle } = subscription;
  const colors = useColors();
  const formatMoney = useCurrencyFormatter();

  return (
    <Pressable
      onPress={onPress}
      style={[styles.row, showDivider && [styles.divider, { borderBottomColor: colors.border }]]}
    >
      <View style={[styles.logo, { backgroundColor: color }]}>
        <Ionicons name={icon} size={24} color="#fff" />
      </View>
      <View style={styles.info}>
        <AppText variant="title">{name}</AppText>
        <AppText variant="muted">Renews in {daysLeft} days</AppText>
      </View>
      <View style={styles.price}>
        <AppText variant="title">{formatMoney(cost)}</AppText>
        <AppText variant="muted">/mo</AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingVertical: 14,
  },
  divider: { borderBottomWidth: 1 },
  logo: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  info: { flex: 1, gap: 2 },
  price: { alignItems: "flex-end", gap: 2 },
});
