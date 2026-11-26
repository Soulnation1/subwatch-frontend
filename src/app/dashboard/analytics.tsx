import AppText from "@/components/ui/app-text";
import Card from "@/components/ui/card";
import ScreenHeader from "@/components/ui/screen-header";
import Tabs from "@/components/ui/tabs";
import { subscriptions } from "@/feature/home/data";
import { spacing } from "@/styles/colors";
import { useCurrencyFormatter } from "@/feature/preferences/preferences-store";
import { useColors } from "@/feature/theme/theme-store";
import { useMemo, useState } from "react";
import { StyleSheet, View } from "react-native";

export type Period = "monthly" | "yearly";

const parseCost = (cost: string) => Number(cost.replace(/[^0-9.]/g, "")) || 0;

export default function Analytics() {
  const [period, setPeriod] = useState<Period>("monthly");
  const colors = useColors();
  const formatMoney = useCurrencyFormatter();
  const multiplier = period === "yearly" ? 12 : 1;

  const { total, categories } = useMemo(() => {
    const byCategory = new Map<string, number>();
    for (const { category, cost } of subscriptions) {
      byCategory.set(category, (byCategory.get(category) ?? 0) + parseCost(cost) * multiplier);
    }
    const categories = [...byCategory.entries()]
      .map(([name, amount]) => ({ name, amount }))
      .sort((a, b) => b.amount - a.amount);
    return { total: categories.reduce((sum, c) => sum + c.amount, 0), categories };
  }, [multiplier]);

  const max = categories[0]?.amount ?? 1;

  return (
    <View>
      <ScreenHeader title="Analytics" />
      <Tabs
        options={[
          { label: "Monthly", value: "monthly" },
          { label: "Yearly", value: "yearly" },
        ]}
        value={period}
        onChange={setPeriod}
      />

      <Card style={styles.totalCard}>
        <AppText variant="eyebrow">Total {period} cost</AppText>
        <AppText variant="brand" style={styles.total}>
          {formatMoney(total)}
        </AppText>
        <AppText variant="muted">Across {subscriptions.length} subscriptions</AppText>
      </Card>

      <AppText variant="title" style={styles.sectionTitle}>
        Spending by category
      </AppText>
      {categories.map(({ name, amount }) => (
        <View key={name} style={styles.categoryRow}>
          <View style={styles.categoryHeader}>
            <AppText variant="body" style={styles.categoryName}>
              {name}
            </AppText>
            <AppText variant="body">{formatMoney(amount)}</AppText>
          </View>
          <View style={[styles.track, { backgroundColor: colors.border }]}>
            <View
              style={[
                styles.fill,
                { width: `${(amount / max) * 100}%`, backgroundColor: colors.primary },
              ]}
            />
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  totalCard: {
    alignItems: "center",
    gap: spacing.sm,
    paddingVertical: spacing.lg,
    marginTop: spacing.md,
  },
  total: { fontSize: 36 },
  sectionTitle: { marginTop: spacing.lg, marginBottom: spacing.sm, fontSize: 16 },
  categoryRow: { marginBottom: spacing.md, gap: 6 },
  categoryHeader: { flexDirection: "row", justifyContent: "space-between" },
  categoryName: { fontWeight: "700", fontSize: 14 },
  track: {
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
  },
  fill: { height: 8, borderRadius: 4 },
});
