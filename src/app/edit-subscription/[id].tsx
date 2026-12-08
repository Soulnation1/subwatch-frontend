import AppText from "@/components/ui/app-text";
import Button from "@/components/ui/button";
import ErrorState from "@/components/ui/error-state";
import Loader from "@/components/ui/loader";
import Modal from "@/components/ui/modal";
import Screen from "@/components/ui/screen";
import { toast } from "@/components/ui/toast";
import SubscriptionForm, {
  type SubscriptionFormValues,
} from "@/feature/subscriptions/subscription-form";
import type { UpdateSubscriptionInput } from "@/feature/subscriptions/types";
import {
  useSubscription,
  useUpdateSubscription,
} from "@/feature/subscriptions/use-subscriptions";
import { ApiError } from "@/lib/api";
import universalStyles from "@/styles/shared";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { View } from "react-native";

export default function EditSubscription() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace({ pathname: "/dashboard/subscription-details/[id]", params: { id } });
  };
  const { data: subscription, isPending, isError, error, refetch } = useSubscription(id);
  const updateSubscription = useUpdateSubscription(id);
  const [pendingChanges, setPendingChanges] = useState<UpdateSubscriptionInput | null>(null);
  const notFound = error instanceof ApiError && error.status === 404;

  const onSubmit = (values: SubscriptionFormValues) => {
    if (!subscription) return;
    const changes: UpdateSubscriptionInput = {};
    if (values.name !== subscription.name) changes.name = values.name;
    if (values.amount !== subscription.amount) changes.amount = values.amount;
    if (values.billingCycle !== subscription.billingCycle) {
      changes.billingCycle = values.billingCycle;
    }
    if (
      values.billingCycle === "DAILY" &&
      values.intervalDays !== undefined &&
      (values.intervalDays !== subscription.intervalDays ||
        values.billingCycle !== subscription.billingCycle)
    ) {
      changes.intervalDays = values.intervalDays;
    }
    if (values.category !== subscription.category) changes.category = values.category;
    if (
      values.nextBillingDate &&
      values.nextBillingDate.slice(0, 10) !== subscription.nextBillingDate.slice(0, 10)
    ) {
      changes.nextBillingDate = values.nextBillingDate;
    }
    if (values.status !== (subscription.status ?? "ACTIVE")) changes.status = values.status;

    if (Object.keys(changes).length === 0) {
      goBack();
      return;
    }

    setPendingChanges(changes);
  };

  const confirmSave = () => {
    const changes = pendingChanges;
    setPendingChanges(null);
    if (!changes) return;

    updateSubscription.mutate(changes, {
      onSuccess: () => {
        toast.success("Subscription updated");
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
        visible={pendingChanges !== null}
        type="confirm"
        title="Edit subscription"
        message="Are you sure you want to make these changes?"
        confirmLabel="Save"
        onClose={() => setPendingChanges(null)}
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
          Edit Subscription
        </AppText>
      </View>

      {isPending ? (
        <Loader label="Loading subscription" />
      ) : isError ? (
        <ErrorState
          message={notFound ? "Subscription not found" : error.message}
          onRetry={notFound ? undefined : refetch}
        />
      ) : (
        <SubscriptionForm
          initial={subscription}
          submitLabel="Save changes"
          isPending={updateSubscription.isPending}
          onSubmit={onSubmit}
        />
      )}
    </Screen>
  );
}
