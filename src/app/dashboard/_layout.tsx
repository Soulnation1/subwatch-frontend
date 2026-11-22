import { Slot } from "expo-router";
import { View } from "react-native";
import Menu from "@/components/menu";
import AppLayout from "@/components/ui/app-layout";

export default function DashboardLayout() {
  return (
    <View style={{ flex: 1 }}>
      <AppLayout>
        <Slot />
      </AppLayout>
      <Menu />
    </View>
  );
}
