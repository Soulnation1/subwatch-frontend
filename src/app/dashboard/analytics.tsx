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
import ChartBreakdown, { type BreakdownItem } from "@/feature/dashboard/chart-breakdown";
import { useDashboard } from "@/feature/dashboard/use-dashboard";
import { billingCycleText, STATUS_COLORS } from "@/feature/subscriptions/helpers";
import type { BillingCycle, SubscriptionStatus } from "@/feature/subscriptions/types";
import { useSubscriptions } from "@/feature/subscriptions/use-subscriptions";
import { spacing } from "@/styles/colors";
import {
  useCompactCurrencyFormatter,
  useCurrencyFormatter,
} from "@/feature/preferences/preferences-store";
import { useColors } from "@/feature/theme/theme-store";
import { useMemo, useState } from "react";
import { RefreshControl,  ScrollView, StyleSheet, View } from "react-native";

export type Period = "monthly" | "yearly";

type Plan = {
  id: string;
  name: string;
  amount: number;
  currency: string;
  billingCycle: BillingCycle;
  intervalDays?: number | null;
  category: string;
};

const STATUSES: { key: SubscriptionStatus; label: string }[] = [
  { key: "ACTIVE", label: "Active" },
  { key: "PAUSED", label: "Paused" },
  { key: "CANCELLED", label: "Cancelled" },
];

export default function Analytics() {
  const [period, setPeriod] = useState<Period>("monthly");
  const [selectedMonth, setSelectedMonth] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<number | null>(null);
  const colors = useColors();
  const formatMoney = useCurrencyFormatter();
  const formatCompact = useCompactCurrencyFormatter();
  const { data, isPending, isError, error, refetch } = useDashboard();
  const { data: subscriptions } = useSubscriptions();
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

  const statusSlices = STATUSES.map(({ key, label }) => ({
    key,
    label,
    value:
      key === "ACTIVE"
        ? (data?.activeSubscriptions ?? 0)
        : key === "PAUSED"
          ? (data?.pausedSubscriptions ?? 0)
          : (data?.cancelledSubscriptions ?? 0),
    color: STATUS_COLORS[key],
  })).filter((slice) => slice.value > 0);

  const months = useMemo(() => projectMonthlySpend(data?.activePlans ?? []), [data]);
  const monthlyBars = months.map(({ date, amount }) => ({
    label: date.toLocaleDateString("en-GB", { month: "short", timeZone: "UTC" }),
    title: date.toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }),
    value: amount,
  }));

  // Selections are indexes, so drop any that no longer exist after a refresh.
  const categoryIndex =
    selectedCategory !== null && selectedCategory < categories.length ? selectedCategory : null;
  const statusIndex =
    selectedStatus !== null && selectedStatus < statusSlices.length ? selectedStatus : null;
  const monthIndex = selectedMonth < months.length ? selectedMonth : 0;

  const planItem = (plan: Plan): BreakdownItem => ({
    id: plan.id,
    name: plan.name,
    category: plan.category,
    detail: billingCycleText(plan.billingCycle, plan.intervalDays),
    amount: formatMoney(plan.amount, plan.currency),
  });

  const categoryOf = (id: string) =>
    data?.activePlans.find((plan) => plan.id === id)?.category ?? "";
  const monthItems: BreakdownItem[] = (months[monthIndex]?.charges ?? []).map((charge) => ({
    id: charge.id,
    name: charge.name,
    category: categoryOf(charge.id),
    detail: charge.count === 1 ? "1 charge" : `${charge.count} charges`,
    amount: formatMoney(charge.amount, charge.currency),
  }));
  const categoryItems =
    categoryIndex === null
      ? []
      : (data?.activePlans ?? [])
          .filter((plan) => plan.category === categories[categoryIndex].name)
          .map(planItem);
  const statusItems =
    statusIndex === null
      ? []
      : (subscriptions ?? [])
          .filter((sub) => (sub.status ?? "ACTIVE") === statusSlices[statusIndex].key)
          .map(planItem);

  return (
    <View style={{ flex: 1 }}>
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
        null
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
            <>
              <DonutChart
                slices={categories.map((c, i) => ({
                  label: c.name,
                  value: c.amount,
                  color: CHART_COLORS[i % CHART_COLORS.length],
                }))}
                selected={categoryIndex}
                onSelect={setSelectedCategory}
                formatValue={(value) => formatCompact(value, currency)}
                centerLabel={period === "yearly" ? "Per year" : "Per month"}
              />
              {categoryIndex !== null && (
                <ChartBreakdown
                  title={`${categories[categoryIndex].name} subscriptions`}
                  items={categoryItems}
                  emptyMessage="No active subscriptions in this category"
                />
              )}
            </>
          )}
        </Card>
        <Card style={styles.chartCard}>
          <AppText variant="title" style={styles.chartTitle}>
            Subscriptions by status
          </AppText>
          {statusSlices.length === 0 ? (
            <EmptyState message="No subscriptions yet" />
          ) : (
            <>
              <DonutChart
                label="Subscriptions by status chart"
                slices={statusSlices}
                selected={statusIndex}
                onSelect={setSelectedStatus}
                formatValue={String}
                centerLabel="Subscriptions"
              />
              {statusIndex !== null && (
                <ChartBreakdown
                  title={`${statusSlices[statusIndex].label} subscriptions`}
                  items={statusItems}
                  emptyMessage="Loading subscriptions…"
                />
              )}
            </>
          )}
        </Card>
        <Card style={styles.chartCard}>
          <AppText variant="title" style={styles.chartTitle}>
            Expected spend by month
          </AppText>
          <BarChart
            bars={monthlyBars}
            selected={monthIndex}
            onSelect={setSelectedMonth}
            formatValue={(value) => formatMoney(value, currency)}
            formatAxis={(value) => formatCompact(value, currency)}
          />
          <ChartBreakdown
            title={`Billed in ${monthlyBars[monthIndex]?.title ?? ""}`}
            items={monthItems}
            emptyMessage="Nothing due this month"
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
      {isPending && <Loader centered label="Loading analytics" />}
    </View>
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