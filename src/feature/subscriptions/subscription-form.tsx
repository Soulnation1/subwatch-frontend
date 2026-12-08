import Button from "@/components/ui/button";
import DatePicker from "@/components/ui/date-picker";
import Input from "@/components/ui/input";
import Select from "@/components/ui/select";
import { useColors } from "@/feature/theme/theme-store";
import { spacing } from "@/styles/colors";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { BILLING_CYCLE_LABELS, intervalLabel } from "./helpers";
import type { BillingCycle, Subscription, SubscriptionStatus } from "./types";

const BILLING_CYCLES = Object.values(BILLING_CYCLE_LABELS);
// Daily subscriptions repeat every 1-6 days; 7+ days is a weekly cycle.
const INTERVAL_DAYS = [1, 2, 3, 4, 5, 6].map(intervalLabel);
const CATEGORIES = [
  "Entertainment",
  "Music",
  "Productivity",
  "Utilities",
  "Education",
  "Internet",
  "Other",
] as const;
const STATUS_LABELS: Record<SubscriptionStatus, string> = {
  ACTIVE: "Active",
  PAUSED: "Paused",
  CANCELLED: "Cancelled",
};
const STATUSES = Object.values(STATUS_LABELS);
// The database column holds at most 10 digits before the decimal point.
const MAX_AMOUNT = 9_999_999_999.99;
const AMOUNT_TOO_LARGE = "Amount is too large";
export type SubscriptionFormValues = {
  name: string;
  amount: number;
  billingCycle: BillingCycle;
  intervalDays?: number;
  category: string;
  // Only sent for daily, weekly and monthly subscriptions on create.
  nextBillingDate?: string;
  status: SubscriptionStatus;
};

type Errors = { name?: string; cost?: string; renewal?: string };

type Props = {
  // When set, the form edits this subscription and renewal is a YYYY-MM-DD date.
  initial?: Subscription;
  submitLabel: string;
  isPending: boolean;
  onSubmit: (values: SubscriptionFormValues) => void;
};

const keyFromLabel = <K extends string>(labels: Record<K, string>, label: string) =>
  (Object.keys(labels) as K[]).find((key) => labels[key] === label);

const toIso = (day: string) => new Date(`${day}T00:00:00.000Z`).toISOString();

const formatDay = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}`;

// Adds months without overflowing into the next month (e.g. Nov 30 + 3 months -> Feb 28).
const addMonths = (from: Date, months: number) => {
  const day = from.getDate();
  const result = new Date(from.getFullYear(), from.getMonth() + months, 1);
  const lastDay = new Date(result.getFullYear(), result.getMonth() + 1, 0).getDate();
  result.setDate(Math.min(day, lastDay));
  return result;
};

// The renewal date a new subscription would default to for the chosen cycle.
const defaultRenewalDate = (cycle: BillingCycle, intervalDays: number) => {
  const now = new Date();
  switch (cycle) {
    case "DAILY":
      return formatDay(new Date(now.getFullYear(), now.getMonth(), now.getDate() + intervalDays));
    case "WEEKLY":
      return formatDay(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7));
    case "MONTHLY":
      return formatDay(addMonths(now, 1));
    case "QUARTERLY":
      return formatDay(addMonths(now, 3));
    case "YEARLY":
      return formatDay(addMonths(now, 12));
  }
};

const isValidDate = (value: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
};

export default function SubscriptionForm({
  initial,
  submitLabel,
  isPending,
  onSubmit,
}: Props) {
  const colors = useColors();
  const isEdit = !!initial;
  const categories: readonly string[] =
    initial && !CATEGORIES.some((c) => c === initial.category)
      ? [...CATEGORIES, initial.category]
      : CATEGORIES;

  const [name, setName] = useState(initial?.name ?? "");
  const [cost, setCost] = useState(initial ? String(initial.amount) : "");
  const [cycle, setCycle] = useState(
    BILLING_CYCLE_LABELS[initial?.billingCycle ?? "MONTHLY"],
  );
  const [category, setCategory] = useState<string>(initial?.category ?? "Entertainment");
  const [status, setStatus] = useState(STATUS_LABELS[initial?.status ?? "ACTIVE"]);
  const [date, setDate] = useState(
    initial?.nextBillingDate.slice(0, 10) ?? defaultRenewalDate("MONTHLY", 1),
  );
  const [errors, setErrors] = useState<Errors>({});
  const [interval, setInterval] = useState(intervalLabel(initial?.intervalDays ?? 1));
  const billingCycle = keyFromLabel(BILLING_CYCLE_LABELS, cycle) ?? "MONTHLY";
  const isDaily = billingCycle === "DAILY";
  const needsDate = isDaily || billingCycle === "WEEKLY" || billingCycle === "MONTHLY";

  const intervalValue = (label: string) => INTERVAL_DAYS.indexOf(label) + 1;

  // On create, picking a cycle (or interval) pre-fills its natural next renewal date.
  const changeCycle = (label: string) => {
    setCycle(label);
    if (isEdit) return;
    const key = keyFromLabel(BILLING_CYCLE_LABELS, label) ?? "MONTHLY";
    setDate(defaultRenewalDate(key, intervalValue(interval)));
  };

  const changeInterval = (label: string) => {
    setInterval(label);
    if (!isEdit) setDate(defaultRenewalDate("DAILY", intervalValue(label)));
  };

  const submit = () => {
    if (isPending) return;
    const next: Errors = {};
    if (!name.trim()) next.name = "Enter a name";
    if (!cost.trim() || Number.isNaN(Number(cost)) || Number(cost) <= 0) {
      next.cost = "Enter a valid amount";
    } else if (Number(cost) > MAX_AMOUNT) {
      next.cost = AMOUNT_TOO_LARGE;
    }
    if ((isEdit || needsDate) && !isValidDate(date)) {
      next.renewal = "Select a renewal date";
    } else if (
      (isEdit || needsDate) &&
      date < formatDay(new Date()) &&
      date !== initial?.nextBillingDate.slice(0, 10)
    ) {
      next.renewal = "Renewal date can't be in the past";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    onSubmit({
      name: name.trim(),
      amount: Number(cost),
      billingCycle,
      ...(isDaily ? { intervalDays: intervalValue(interval) } : {}),
      category,
      ...(isEdit || needsDate ? { nextBillingDate: toIso(date) } : {}),
      status: keyFromLabel(STATUS_LABELS, status) ?? "ACTIVE",
    });
  };

  return (
    <View style={styles.form}>
        <Select
        label="Category"
        value={category}
        options={categories}
        onChange={setCategory}
      />
      <Input
        label="Name"
        value={name}
        onChangeText={setName}
        placeholder="e.g. ChatGPT Plus"
        error={errors.name}
        returnKeyType="next"
      />
      <Input
        label="Cost"
        value={cost}
        onChangeText={setCost}
        placeholder="Amount"
        keyboardType="decimal-pad"
        error={Number(cost) > MAX_AMOUNT ? AMOUNT_TOO_LARGE : errors.cost}
      />
      <Select
        label="Billing cycle"
        value={cycle}
        options={BILLING_CYCLES}
        onChange={changeCycle}
      />
      {isDaily && (
        <Select
          label="Duration"
          value={interval}
          options={INTERVAL_DAYS}
          onChange={changeInterval}
        />
      )}
      <DatePicker
        label="Next renewal date"
        value={date}
        onChange={setDate}
        minimumDate={new Date()}
        disabled={(!isEdit && !needsDate) || (isEdit && status !== STATUS_LABELS.ACTIVE)}
        error={errors.renewal}
      />
      {isEdit && (
        <Select
          label="Status"
          value={status}
          options={initial?.status === "CANCELLED" ? [STATUS_LABELS.ACTIVE, STATUS_LABELS.CANCELLED] : STATUSES}
          onChange={setStatus}
        />
      )}
      <Button
        variant="solid"
        title={submitLabel}
        color={colors.onPrimary}
        onPress={submit}
        disabled={isPending}
        style={styles.save}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: spacing.md },
  save: { marginTop: spacing.md },
});
