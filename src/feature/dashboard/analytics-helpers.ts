import type { DashboardData } from "./dashboard-api";

export const CHART_COLORS = [
  "#1467A3",
  "#16A34A",
  "#F59E0B",
  "#8E44AD",
  "#E84393",
  "#16A085",
  "#DC2626",
];

type Plan = DashboardData["activePlans"][number];

const MONTHS_PER_CYCLE = { MONTHLY: 1, QUARTERLY: 3, YEARLY: 12 } as const;

// Anchor + k months in UTC, clamped to the last day of the target month.
const addUtcMonths = (anchor: Date, months: number) => {
  const target = new Date(Date.UTC(anchor.getUTCFullYear(), anchor.getUTCMonth() + months, 1));
  const lastDay = new Date(
    Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0),
  ).getUTCDate();
  target.setUTCDate(Math.min(anchor.getUTCDate(), lastDay));
  return target;
};

const occurrence = (plan: Plan, anchor: Date, k: number) => {
  switch (plan.billingCycle) {
    case "DAILY":
      return new Date(anchor.getTime() + k * (plan.intervalDays ?? 1) * 86_400_000);
    case "WEEKLY":
      return new Date(anchor.getTime() + k * 7 * 86_400_000);
    default:
      return addUtcMonths(anchor, k * MONTHS_PER_CYCLE[plan.billingCycle]);
  }
};

// The backend stores no payment history, so this projects what each active
// subscription is expected to cost in each of the next `months` calendar months.
export function projectMonthlySpend(plans: Plan[], months = 12, now = new Date()) {
  const start = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1);
  const end = Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + months, 1);
  const buckets = Array.from({ length: months }, (_, i) => {
    const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + i, 1));
    return { date, amount: 0 };
  });

  for (const plan of plans) {
    if (plan.status && plan.status !== "ACTIVE") continue;
    const anchor = new Date(plan.nextBillingDate);
    for (let k = 0; ; k++) {
      const due = occurrence(plan, anchor, k);
      const time = due.getTime();
      if (time >= end) break;
      if (time < start) continue;
      const index =
        (due.getUTCFullYear() - now.getUTCFullYear()) * 12 +
        (due.getUTCMonth() - now.getUTCMonth());
      buckets[index].amount += plan.amount;
    }
  }

  return buckets;
}
