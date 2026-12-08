import { useAccountStore } from "@/feature/onboarding/account-store";
import { useSessionStore } from "@/feature/auth/session-store";
import { Redirect } from "expo-router";

export default function Index() {
  const hasOnboarded = useAccountStore((s) => s.hasOnboarded);
  const hasAccount = useAccountStore((s) => s.hasAccount);
  const isSignedIn = useSessionStore((s) => !!s.accessToken);

  if (isSignedIn) return <Redirect href="/dashboard" />;
  if (!hasOnboarded) return <Redirect href="/onboarding" />;
  if (!hasAccount) return <Redirect href="/signup" />;
  return <Redirect href="/login" />;
}
