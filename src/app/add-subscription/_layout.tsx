import AppLayout from "@/components/ui/app-layout";
import { Slot } from "expo-router";

export default function AddSubscriptionLayout() {
  return (
    <AppLayout>
      <Slot />
    </AppLayout>
  );
}
