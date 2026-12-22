import Constants from "expo-constants";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import { AndroidImportance } from "expo-notifications";
import { Platform } from "react-native";
import { registerPushToken, unregisterPushToken } from "./notifications-api";

// Push needs a native build on a physical device; web and simulators skip it.
export const pushSupported = Platform.OS !== "web";

// Shown while the app is open, so a reminder isn't silently swallowed.
export const configureForegroundNotifications = () => {
  if (!pushSupported) return;
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
    }),
  });
};

// Kept in memory so logout can unregister this device before the session is cleared.
let registeredToken: string | null = null;

export async function registerForPushNotifications() {
  if (!pushSupported || !Device.isDevice) return;

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "Renewal reminders",
      importance: AndroidImportance.DEFAULT,
    });
  }

  let { status } = await Notifications.getPermissionsAsync();
  if (status !== "granted") {
    ({ status } = await Notifications.requestPermissionsAsync());
  }
  if (status !== "granted") return;

  const projectId = Constants.expoConfig?.extra?.eas?.projectId ?? Constants.easConfig?.projectId;
  const { data: token } = await Notifications.getExpoPushTokenAsync({ projectId });

  await registerPushToken(token, Platform.OS === "ios" ? "ios" : "android");
  registeredToken = token;
}

export function unregisterFromPushNotifications() {
  if (!registeredToken) return;
  const token = registeredToken;
  registeredToken = null;
  // Fire and forget: logout must not wait on, or fail because of, the network.
  unregisterPushToken(token).catch(() => {});
}
