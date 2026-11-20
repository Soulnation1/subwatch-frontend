import { Slot } from "expo-router";
import { View } from "react-native";
import Menu from "@/components/menu";

export default function DashboardLayout() {
  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        <Slot />
      </View>
      <Menu />
    </View>
  );
}
