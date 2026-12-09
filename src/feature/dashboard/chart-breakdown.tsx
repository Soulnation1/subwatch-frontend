import AppText from "@/components/ui/app-text";
import { getSubscriptionVisual } from "@/feature/subscriptions/helpers";
import { useColors } from "@/feature/theme/theme-store";
import { spacing } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";

export type BreakdownItem = {
  id: string;
  name: string;
  category: string;
  detail: string;
  amount: string;
};

type Props = { title: string; items: BreakdownItem[]; emptyMessage: string };

// Compact list shown under a chart for the selected bar or segment.
export default function ChartBreakdown({ title, items, emptyMessage }: Props) {
  const colors = useColors();

  return (
    <View style={[styles.wrap, { borderTopColor: colors.border }]}>
      <AppText variant="muted" style={styles.title}>
        {title}
      </AppText>
      {items.length === 0 ? (
        <AppText variant="muted" style={styles.empty}>
          {emptyMessage}
        </AppText>
      ) : (
        items.map((item) => {
          const { icon, color } = getSubscriptionVisual(item.name, item.category);
          return (
            <Pressable
              key={item.id}
              onPress={() =>
                router.push({
                  pathname: "/dashboard/subscription-details/[id]",
                  params: { id: item.id, from: "/dashboard/analytics" },
                })
              }
              accessibilityRole="button"
              accessibilityLabel={`${item.name}, ${item.amount}. View details`}
              style={({ pressed }) => [styles.row, pressed && styles.pressed]}
            >
              <View style={[styles.logo, { backgroundColor: color }]}>
                <Ionicons name={icon} size={16} color="#fff" />
              </View>
              <View style={styles.info}>
                <AppText variant="body" numberOfLines={2} style={styles.name}>
                  {item.name}
                </AppText>
                <AppText variant="muted" numberOfLines={1} style={styles.detail}>
                  {item.detail}
                </AppText>
              </View>
              <AppText variant="body" numberOfLines={1} style={styles.amount}>
                {item.amount}
              </AppText>
              <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
            </Pressable>
          );
        })
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignSelf: "stretch", borderTopWidth: 1, paddingTop: spacing.sm, gap: 2 },
  title: { fontSize: 12, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 },
  empty: { fontSize: 13, paddingVertical: spacing.sm },
  row: { flexDirection: "row", alignItems: "center", gap: spacing.sm, paddingVertical: 8 },
  pressed: { opacity: 0.6 },
  logo: {
    width: 32,
    height: 32,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  info: { flex: 1, minWidth: 0 },
  name: { fontSize: 14, fontWeight: "700" },
  detail: { fontSize: 12 },
  amount: { fontSize: 14, fontWeight: "700", flexShrink: 1, maxWidth: "55%", textAlign: "right" },
});
