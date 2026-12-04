import AppText from "@/components/ui/app-text";
import Button from "@/components/ui/button";
import Screen from "@/components/ui/screen";
import { toast } from "@/components/ui/toast";
import { usePreferencesStore } from "@/feature/preferences/preferences-store";
import SubscriptionForm from "@/feature/subscriptions/subscription-form";
import { useCreateSubscription } from "@/feature/subscriptions/use-subscriptions";
import universalStyles from "@/styles/shared";
import { ApiError } from "@/lib/api";
import { router } from "expo-router";
import { View } from "react-native";

export default function AddSubscription() {
  const currency = usePreferencesStore((s) => s.currency);
  const createSubscription = useCreateSubscription();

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

      <SubscriptionForm
        submitLabel="Save subscription"
        isPending={createSubscription.isPending}
        onSubmit={({ status: _status, ...values }) =>
          createSubscription.mutate(
            { ...values, currency },
            {
              onSuccess: () => {
                toast.success("Subscription added");
                router.back();
              },
              onError: (e) =>
                toast.error(
                  e instanceof ApiError
                    ? e.message
                    : "Something went wrong. Please try again.",
                ),
            },
          )
        }
      />
    </Screen>
  );
}
