import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import Select from "@/components/ui/select";
import { useColors } from "@/feature/theme/theme-store";
import { spacing } from "@/styles/colors";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { BILLING_CYCLE_LABELS, daysUntil } from "./helpers";
import type { BillingCycle, Subscription, SubscriptionStatus } from "./types";

const BILLING_CYCLES = Object.values(BILLING_CYCLE_LABELS);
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
  category: string;
  nextBillingDate: string;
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

const dateInDays = (days: number) => {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString();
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
  const [days, setDays] = useState(initial ? String(daysUntil(initial.nextBillingDate)) : "7");
  const [date, setDate] = useState(initial?.nextBillingDate.slice(0, 10) ?? "");
  const [errors, setErrors] = useState<Errors>({});

  const submit = () => {
    if (isPending) return;
    const next: Errors = {};
    if (!name.trim()) next.name = "Enter a name";
    if (!cost.trim() || Number.isNaN(Number(cost)) || Number(cost) <= 0) {
      next.cost = "Enter a valid amount";
    }
    if (isEdit) {
      if (!isValidDate(date.trim())) next.renewal = "Use the format YYYY-MM-DD";
    } else if (!/^\d+$/.test(days) || Number(days) < 1) {
      next.renewal = "Enter a whole number of days";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    onSubmit({
      name: name.trim(),
      amount: Number(cost),
      billingCycle: keyFromLabel(BILLING_CYCLE_LABELS, cycle) ?? "MONTHLY",
      category,
      nextBillingDate: isEdit
        ? new Date(`${date.trim()}T00:00:00.000Z`).toISOString()
        : dateInDays(Number(days)),
      status: keyFromLabel(STATUS_LABELS, status) ?? "ACTIVE",
    });
  };

  return (
    <View style={styles.form}>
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
      <Select
        label="Category"
        value={category}
        options={categories}
        onChange={setCategory}
      />
      {isEdit ? (
        <>
          <Input
            label="Next renewal date"
            value={date}
            onChangeText={setDate}
            placeholder="YYYY-MM-DD"
            autoCapitalize="none"
            autoCorrect={false}
            error={errors.renewal}
          />
          <Select label="Status" value={status} options={STATUSES} onChange={setStatus} />
        </>
      ) : (
        <Input
          label="Days until next renewal"
          value={days}
          onChangeText={setDays}
          keyboardType="number-pad"
          error={errors.renewal}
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
