import { useAccountStore } from "@/feature/onboarding/account-store";
import { Redirect } from "expo-router";

export default function Index() {
  const hasOnboarded = useAccountStore((s) => s.hasOnboarded);
  const hasAccount = useAccountStore((s) => s.hasAccount);

  if (!hasOnboarded) return <Redirect href="/onboarding" />;
  if (!hasAccount) return <Redirect href="/signup" />;
  return <Redirect href="/login" />;
}
