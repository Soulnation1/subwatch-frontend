import { ApiError, api } from "@/lib/api";
import type { BillingCycle, SubscriptionStatus } from "@/feature/subscriptions/types";

export type DashboardData = {
  user: { id: string; fullName: string; currency: string; profilePicture: string | null };
  totalSubscriptions: number;
  activeSubscriptions: number;
  pausedSubscriptions: number;
  cancelledSubscriptions: number;
  overdueCount: number;
  overdueIds: string[];
  activePlans: {
    id: string;
    name: string;
    amount: number;
    currency: string;
    billingCycle: BillingCycle;
    intervalDays: number | null;
    status: SubscriptionStatus;
    category: string;
    nextBillingDate: string;
  }[];
  monthlySpend: number;
  nextPayment: { date: string; daysRemaining: number } | null;
  upcomingPayments: {
    id: string;
    name: string;
    amount: number;
    currency: string;
    date: string;
    daysRemaining: number;
  }[];
  spendingByCategory: { category: string; amount: number }[];
};

const EXCHANGE_RATE_UNAVAILABLE_MESSAGE =
  "Real-time exchange rates aren't available right now.";

export const getDashboard = () =>
  api<DashboardData>("/api/dashboard").catch((e: unknown) => {
    if (e instanceof ApiError && e.code === "EXCHANGE_RATE_UNAVAILABLE") {
      throw new ApiError(EXCHANGE_RATE_UNAVAILABLE_MESSAGE, e.status, e.details, e.code);
    }
    throw e;
  });
