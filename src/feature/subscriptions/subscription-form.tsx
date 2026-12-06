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

const todayIso = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}`;
};

const toIso = (day: string) => new Date(`${day}T00:00:00.000Z`).toISOString();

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
  const [date, setDate] = useState(initial?.nextBillingDate.slice(0, 10) ?? todayIso());
  const [errors, setErrors] = useState<Errors>({});
  const [interval, setInterval] = useState(intervalLabel(initial?.intervalDays ?? 1));
  const billingCycle = keyFromLabel(BILLING_CYCLE_LABELS, cycle) ?? "MONTHLY";
  const isDaily = billingCycle === "DAILY";
  const needsDate = isDaily || billingCycle === "WEEKLY" || billingCycle === "MONTHLY";

  const submit = () => {
    if (isPending) return;
    const next: Errors = {};
    if (!name.trim()) next.name = "Enter a name";
    if (!cost.trim() || Number.isNaN(Number(cost)) || Number(cost) <= 0) {
      next.cost = "Enter a valid amount";
    }
    if ((isEdit || needsDate) && !isValidDate(date)) next.renewal = "Select a renewal date";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    onSubmit({
      name: name.trim(),
      amount: Number(cost),
      billingCycle,
      ...(isDaily ? { intervalDays: INTERVAL_DAYS.indexOf(interval) + 1 } : {}),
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
        error={errors.cost}
      />
      <Select
        label="Billing cycle"
        value={cycle}
        options={BILLING_CYCLES}
        onChange={setCycle}
      />
      {isDaily && (
        <Select
          label="Repeat every"
          value={interval}
          options={INTERVAL_DAYS}
          onChange={setInterval}
        />
      )}
      <DatePicker
        label="Next renewal date"
        value={date}
        onChange={setDate}
        minimumDate={isEdit ? undefined : new Date()}
        disabled={!isEdit && !needsDate}
        error={errors.renewal}
      />
      {isEdit && (
        <Select label="Status" value={status} options={STATUSES} onChange={setStatus} />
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
