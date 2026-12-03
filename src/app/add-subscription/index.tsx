import AppText from "@/components/ui/app-text";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import Screen from "@/components/ui/screen";
import Select from "@/components/ui/select";
import { toast } from "@/components/ui/toast";
import { usePreferencesStore } from "@/feature/preferences/preferences-store";
import { BILLING_CYCLE_LABELS } from "@/feature/subscriptions/helpers";
import type { BillingCycle } from "@/feature/subscriptions/types";
import { useCreateSubscription } from "@/feature/subscriptions/use-subscriptions";
import universalStyles from "@/styles/shared";
import { useColors } from "@/feature/theme/theme-store";
import { ApiError } from "@/lib/api";
import { spacing } from "@/styles/colors";
import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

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

type Errors = { name?: string; cost?: string; days?: string };

const cycleFromLabel = (label: string) =>
  (Object.keys(BILLING_CYCLE_LABELS) as BillingCycle[]).find(
    (cycle) => BILLING_CYCLE_LABELS[cycle] === label,
  ) ?? "MONTHLY";

const dateInDays = (days: number) => {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString();
};

export default function AddSubscription() {
  const colors = useColors();
  const currency = usePreferencesStore((s) => s.currency);
  const createSubscription = useCreateSubscription();
  const [name, setName] = useState("");
  const [cost, setCost] = useState("");
  const [cycle, setCycle] = useState<(typeof BILLING_CYCLES)[number]>("Monthly");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("Entertainment");
  const [days, setDays] = useState("7");
  const [errors, setErrors] = useState<Errors>({});

  const onSubmit = () => {
    if (createSubscription.isPending) return;
    const next: Errors = {};
    if (!name.trim()) next.name = "Enter a name";
    if (!cost.trim() || Number.isNaN(Number(cost)) || Number(cost) <= 0) {
      next.cost = "Enter a valid amount";
    }
    if (!/^\d+$/.test(days) || Number(days) < 1) {
      next.days = "Enter a whole number of days";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    createSubscription.mutate(
      {
        name: name.trim(),
        amount: Number(cost),
        currency,
        billingCycle: cycleFromLabel(cycle),
        category,
        nextBillingDate: dateInDays(Number(days)),
      },
      {
        onSuccess: () => {
          toast.success("Subscription added");
          router.back();
        },
        onError: (e) =>
          toast.error(
            e instanceof ApiError ? e.message : "Something went wrong. Please try again.",
          ),
      },
    );
  };

  return (
    <Screen>
      <View style={{ ...universalStyles.flexX, alignItems: "center" }}>
        <Button
          style={{ width: "25%" }}
          title="Back"
          icon="arrow-back"
          onPress={() => router.back()}
        />
        <AppText variant="title" style={{ marginLeft: 35 }}>
          Add Subscription
        </AppText>
      </View>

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
          options={CATEGORIES}
          onChange={setCategory}
        />
        <Input
          label="Days until next renewal"
          value={days}
          onChangeText={setDays}
          keyboardType="number-pad"
          error={errors.days}
        />
        <Button
          variant="solid"
          title="Save subscription"
          color={colors.onPrimary}
          onPress={onSubmit}
          disabled={createSubscription.isPending}
          style={styles.save}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: { gap: spacing.md },
  save: { marginTop: spacing.md },
});
