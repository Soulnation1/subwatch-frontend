import AppText from "@/components/ui/app-text";
import BarChart from "@/components/ui/bar-chart";
import Card from "@/components/ui/card";
import DonutChart from "@/components/ui/donut-chart";
import EmptyState from "@/components/ui/empty-state";
import ErrorState from "@/components/ui/error-state";
import Loader from "@/components/ui/loader";
import ScreenHeader from "@/components/ui/screen-header";
import Tabs from "@/components/ui/tabs";
import { CHART_COLORS, projectMonthlySpend } from "@/feature/dashboard/analytics-helpers";
import { useDashboard } from "@/feature/dashboard/use-dashboard";
import { STATUS_COLORS } from "@/feature/subscriptions/helpers";
import { spacing } from "@/styles/colors";
import { useCurrencyFormatter } from "@/feature/preferences/preferences-store";
import { useColors } from "@/feature/theme/theme-store";
import { useMemo, useState } from "react";
import { RefreshControl,  ScrollView, StyleSheet, View } from "react-native";

export type Period = "monthly" | "yearly";

export default function Analytics() {
  const [period, setPeriod] = useState<Period>("monthly");
  const colors = useColors();
  const formatMoney = useCurrencyFormatter();
  const { data, isPending, isError, error, refetch } = useDashboard();
  const multiplier = period === "yearly" ? 12 : 1;

  // The backend reports monthly amounts already converted to the user's currency.
  const categories = useMemo(
    () =>
      (data?.spendingByCategory ?? [])
        .map(({ category, amount }) => ({ name: category, amount: amount * multiplier }))
        .sort((a, b) => b.amount - a.amount),
    [data, multiplier],
  );
  const total = (data?.monthlySpend ?? 0) * multiplier;
  const currency = data?.user.currency;

  const max = categories[0]?.amount ?? 1;

  const statusSlices = [
    { label: "Active", value: data?.activeSubscriptions ?? 0, color: STATUS_COLORS.ACTIVE },
    { label: "Paused", value: data?.pausedSubscriptions ?? 0, color: STATUS_COLORS.PAUSED },
    { label: "Cancelled", value: data?.cancelledSubscriptions ?? 0, color: STATUS_COLORS.CANCELLED },
  ]
    .filter((slice) => slice.value > 0)
    .map((slice) => ({ ...slice, label: `${slice.label} (${slice.value})` }));

  const monthlyBars = useMemo(
    () =>
      projectMonthlySpend(data?.activePlans ?? []).map(({ date, amount }, i) => ({
        label: date.toLocaleDateString("en-GB", { month: "short", timeZone: "UTC" }),
        value: amount,
        highlight: i === 0,
      })),
    [data],
  );

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={isPending}
          onRefresh={async () => {
            await refetch();
          }}
        />
      }
    >
      <ScreenHeader title="Analytics" />
      <Tabs
        options={[
          { label: "Monthly", value: "monthly" },
          { label: "Yearly", value: "yearly" },
        ]}
        value={period}
        onChange={setPeriod}
      />

      {isPending ? (
        <Loader label="Loading analytics" style={styles.state} />
      ) : isError ? (
        <ErrorState message={error.message} onRetry={refetch} />
      ) : (
        <>
      <Card style={styles.totalCard}>
        <AppText variant="eyebrow">
          {period === "yearly" ? "Projected yearly cost" : "Total monthly cost"}
        </AppText>
        <AppText variant="brand" style={styles.total} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.5}>
          {formatMoney(total, currency)}
        </AppText>
        <AppText variant="muted">
          Across {data.activeSubscriptions} active {data.activeSubscriptions === 1 ? "subscription" : "subscriptions"}
        </AppText>
      </Card>

      <View style={styles.charts}>
        <Card style={styles.chartCard}>
          <AppText variant="title" style={styles.chartTitle}>
            Category share
          </AppText>
          {categories.length === 0 ? (
            <EmptyState message="No spending to show yet" />
          ) : (
            <DonutChart
              slices={categories.map((c, i) => ({
                label: c.name,
                value: c.amount,
                color: CHART_COLORS[i % CHART_COLORS.length],
              }))}
            />
          )}
        </Card>
        <Card style={styles.chartCard}>
          <AppText variant="title" style={styles.chartTitle}>
            Subscriptions by status
          </AppText>
          {statusSlices.length === 0 ? (
            <EmptyState message="No subscriptions yet" />
          ) : (
            <DonutChart label="Subscriptions by status chart" slices={statusSlices} />
          )}
        </Card>
        <Card style={styles.chartCard}>
          <AppText variant="title" style={styles.chartTitle}>
            Expected spend by month
          </AppText>
          <BarChart
            bars={monthlyBars}
            formatValue={(value) => formatMoney(value, currency)}
          />
        </Card>
      </View>

      <AppText variant="title" style={styles.sectionTitle}>
        Spending by category
      </AppText>
      {categories.length === 0 && <EmptyState message="No spending to show yet" />}
      {categories.map(({ name, amount }) => (
        <View key={name} style={styles.categoryRow}>
          <View style={styles.categoryHeader}>
            <AppText variant="body" style={styles.categoryName} numberOfLines={1}>
              {name}
            </AppText>
            <AppText variant="body" style={styles.categoryAmount} numberOfLines={1}>
              {formatMoney(amount, currency)}
            </AppText>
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
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  state: { marginTop: spacing.xl },
  charts: { flexDirection: "row", flexWrap: "wrap", gap: spacing.md, marginTop: spacing.md },
  chartCard: { flexGrow: 1, flexBasis: 280, gap: spacing.md },
  chartTitle: { fontSize: 16 },
  totalCard: {
    alignItems: "center",
    gap: spacing.sm,
    paddingVertical: spacing.lg,
    marginTop: spacing.md,
  },
  total: { fontSize: 36, alignSelf: "stretch", textAlign: "center" },
  sectionTitle: { marginTop: spacing.lg, marginBottom: spacing.sm, fontSize: 16 },
  categoryRow: { marginBottom: spacing.md, gap: 6 },
  categoryHeader: { flexDirection: "row", justifyContent: "space-between", gap: spacing.md },
  categoryName: { fontWeight: "700", fontSize: 14, flex: 1, minWidth: 0 },
  categoryAmount: { flexShrink: 0, maxWidth: "55%" },
  track: {
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
  },
  fill: { height: 8, borderRadius: 4 },
});
