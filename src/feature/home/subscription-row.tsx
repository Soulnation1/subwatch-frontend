import AppText from "@/components/ui/app-text";
import { colors, spacing } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";

export type Subscription = {
  id: string;
  name: string;
  price: string;
  daysLeft: number;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
};

type Props = { subscription: Subscription; showDivider?: boolean };

export default function SubscriptionRow({ subscription, showDivider }: Props) {
  const { name, price, daysLeft, icon, color } = subscription;

  return (
    <View style={[styles.row, showDivider && styles.divider]}>
      <View style={[styles.logo, { backgroundColor: color }]}>
        <Ionicons name={icon} size={24} color="#fff" />
      </View>
      <View style={styles.info}>
        <AppText variant="title">{name}</AppText>
        <AppText variant="muted">Renews in {daysLeft} days</AppText>
      </View>
      <View style={styles.price}>
        <AppText variant="title">{price}</AppText>
        <AppText variant="muted">/mo</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingVertical: 14,
  },
  divider: { borderBottomWidth: 1, borderBottomColor: colors.border },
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
