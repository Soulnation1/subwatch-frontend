import { api } from "@/lib/api";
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
  totalActiveSpend: number;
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
  // True when live exchange rates couldn't be loaded; other-currency plans are then unconverted.
  ratesUnavailable: boolean;
};

export const getDashboard = () => api<DashboardData>("/api/dashboard");
