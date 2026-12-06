import type { BillingCycle, SubscriptionIcon } from "./types";

export const BILLING_CYCLE_LABELS: Record<BillingCycle, string> = {
  DAILY: "Daily",
  WEEKLY: "Weekly",
  MONTHLY: "Monthly",
  QUARTERLY: "Quarterly",
  YEARLY: "Yearly",
};

export const BILLING_CYCLE_SUFFIX: Record<Exclude<BillingCycle, "DAILY">, string> = {
  WEEKLY: "/wk",
  MONTHLY: "/mo",
  QUARTERLY: "/qtr",
  YEARLY: "/yr",
};

export const intervalLabel = (days: number) => (days === 1 ? "1 day" : `${days} days`);

export const billingSuffix = (cycle: BillingCycle, intervalDays?: number | null) =>
  cycle === "DAILY"
    ? !intervalDays || intervalDays === 1
      ? "/day"
      : `/${intervalDays} days`
    : BILLING_CYCLE_SUFFIX[cycle];

export const billingCycleText = (cycle: BillingCycle, intervalDays?: number | null) =>
  cycle === "DAILY" && intervalDays && intervalDays > 1
    ? `Every ${intervalDays} days`
    : BILLING_CYCLE_LABELS[cycle];

const CATEGORY_ICONS: Record<string, SubscriptionIcon> = {
  Entertainment: "film",
  Music: "musical-notes",
  Productivity: "grid",
  Utilities: "construct",
  Education: "school",
  internet: "wifi",
  Health: "heart",
};

const COLORS = ["#1DB954", "#FF3B30", "#0A73D9", "#8E44AD", "#F39C12", "#16A085", "#E84393"];

// The backend stores no logo or colour, so derive a stable look from the name.
export const getSubscriptionVisual = (name: string, category: string) => {
  const hash = [...name].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return {
    icon: CATEGORY_ICONS[category] ?? ("card" as SubscriptionIcon),
    color: COLORS[hash % COLORS.length],
  };
};

const startOfUtcDay = (date: Date) =>
  Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());

export const daysUntil = (isoDate: string) =>
  Math.round((startOfUtcDay(new Date(isoDate)) - startOfUtcDay(new Date())) / 86_400_000);

export const renewalLabel = (days: number) => {
  if (days < 0) return "Payment overdue";
  if (days === 0) return "Renews today";
  if (days === 1) return "Renews tomorrow";
  return `Renews in ${days} days`;
};

export const formatDate = (isoDate: string) =>
  new Date(isoDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
