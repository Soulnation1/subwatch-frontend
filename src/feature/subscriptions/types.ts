import type { Ionicons } from "@expo/vector-icons";

export type BillingCycle = "DAILY" | "WEEKLY" | "MONTHLY" | "QUARTERLY" | "YEARLY";
export type SubscriptionStatus = "ACTIVE" | "PAUSED" | "CANCELLED";

export type Subscription = {
  id: string;
  name: string;
  amount: number;
  currency: string;
  billingCycle: BillingCycle;
  // Only set for DAILY subscriptions (renews every N days).
  intervalDays?: number | null;
  category: string;
  nextBillingDate: string;
  status?: SubscriptionStatus;
  lastRenewedAt?: string | null;
};

// Prisma serializes Decimal columns as strings.
export type SubscriptionDto = Omit<Subscription, "amount"> & {
  amount: string;
  status: SubscriptionStatus;
};

export type CreateSubscriptionInput = {
  name: string;
  amount: number;
  currency: string;
  billingCycle: BillingCycle;
  intervalDays?: number;
  category: string;
  nextBillingDate?: string;
};

// The backend rejects an empty update, so at least one field must be set.
export type UpdateSubscriptionInput = Partial<CreateSubscriptionInput> & {
  status?: SubscriptionStatus;
};

export type SubscriptionIcon = keyof typeof Ionicons.glyphMap;
