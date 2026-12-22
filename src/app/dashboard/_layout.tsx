import { Slot } from "expo-router";
import { View } from "react-native";
import Menu from "@/components/menu";
import AppLayout from "@/components/ui/app-layout";
import { usePushNotifications } from "@/feature/notifications/use-push-notifications";
import { useSettings } from "@/feature/settings/use-settings";

export default function DashboardLayout() {
  // Loads the saved settings so the display currency is in sync across screens.
  useSettings();
  usePushNotifications();

  return (
    <View style={{ flex: 1 }}>
      <AppLayout>
        <Slot />
      </AppLayout>
      <Menu />
    </View>
  );
}
