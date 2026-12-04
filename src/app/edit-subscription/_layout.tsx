import AppLayout from "@/components/ui/app-layout";
import { Slot } from "expo-router";

export default function EditSubscriptionLayout() {
  return (
    <AppLayout>
      <Slot />
    </AppLayout>
  );
}
