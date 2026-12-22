import { queryClient } from "@/lib/query-client";
import * as Notifications from "expo-notifications";
import { router } from "expo-router";
import { useEffect } from "react";
import { notificationKeys } from "./use-notifications";
import { pushSupported, registerForPushNotifications } from "./push";

const openSubscription = (response: Notifications.NotificationResponse) => {
  queryClient.invalidateQueries({ queryKey: notificationKeys.all });
  const subscriptionId = response.notification.request.content.data?.subscriptionId;
  if (typeof subscriptionId === "string") {
    router.push({
      pathname: "/dashboard/subscription-details/[id]",
      params: { id: subscriptionId, from: "/dashboard" },
    });
  }
};

// Registers this device for push, keeps the in-app list fresh when a push
// arrives, and opens the subscription when a notification is tapped.
// Does nothing on web, where push isn't available (the in-app list still works).
export function usePushNotifications() {
  useEffect(() => {
    if (!pushSupported) return;

    registerForPushNotifications().catch(() => {
      // Push is optional; the in-app notifications still work without it.
    });

    const received = Notifications.addNotificationReceivedListener(() => {
      queryClient.invalidateQueries({ queryKey: notificationKeys.all });
    });

    let handledId: string | null = null;
    const handle = (response: Notifications.NotificationResponse) => {
      const id = response.notification.request.identifier;
      if (handledId === id) return;
      handledId = id;
      openSubscription(response);
    };

    // A tap that launched the app from a closed state, then taps while it's running.
    const launchResponse = Notifications.getLastNotificationResponse();
    if (launchResponse) handle(launchResponse);
    const tapped = Notifications.addNotificationResponseReceivedListener(handle);

    return () => {
      received.remove();
      tapped.remove();
    };
  }, []);
}
