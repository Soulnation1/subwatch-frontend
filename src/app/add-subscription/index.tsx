import AppText from "@/components/ui/app-text";
import Button from "@/components/ui/button";
import Modal from "@/components/ui/modal";
import Screen from "@/components/ui/screen";
import { toast } from "@/components/ui/toast";
import { usePreferencesStore } from "@/feature/preferences/preferences-store";
import SubscriptionForm from "@/feature/subscriptions/subscription-form";
import type { CreateSubscriptionInput } from "@/feature/subscriptions/types";
import { useCreateSubscription } from "@/feature/subscriptions/use-subscriptions";
import universalStyles from "@/styles/shared";
import { ApiError } from "@/lib/api";
import { router } from "expo-router";
import { useState } from "react";
import { View } from "react-native";

const goBack = () => {
  if (router.canGoBack()) router.back();
  else router.replace("/dashboard");
};

export default function AddSubscription() {
  const currency = usePreferencesStore((s) => s.currency);
  const createSubscription = useCreateSubscription();
  const [pending, setPending] = useState<CreateSubscriptionInput | null>(null);

  const confirmSave = () => {
    const input = pending;
    setPending(null);
    if (!input) return;

    createSubscription.mutate(input, {
      onSuccess: () => {
        toast.success("Subscription added");
        goBack();
      },
      onError: (e) =>
        toast.error(
          e instanceof ApiError ? e.message : "Something went wrong. Please try again.",
        ),
    });
  };

  return (
    <Screen>
      <Modal
        visible={pending !== null}
        type="confirm"
        title="Add subscription?"
        message="Are you sure you want to add this subscription?"
        confirmLabel="Add"
        onClose={() => setPending(null)}
        onConfirm={confirmSave}
      />

      <View style={{ ...universalStyles.flexX, alignItems: "center" }}>
        <Button
          style={{ width: "25%" }}
          title="Back"
          icon="arrow-back"
          onPress={() => goBack()}
        />
        <AppText variant="title" style={{ marginLeft: 35 }}>
          Add Subscription
        </AppText>
      </View>

      <SubscriptionForm
        submitLabel="Save subscription"
        isPending={createSubscription.isPending}
        onSubmit={({ status: _status, ...values }) => setPending({ ...values, currency })}
      />
    </Screen>
  );
}
