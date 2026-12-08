import { useAccountStore } from "@/feature/onboarding/account-store";
import { useSessionStore } from "@/feature/auth/session-store";
import LandingPage from "@/feature/landing/landing-page";
import { Redirect } from "expo-router";
import { Platform } from "react-native";

export default function Index() {
  const hasOnboarded = useAccountStore((s) => s.hasOnboarded);
  const hasAccount = useAccountStore((s) => s.hasAccount);
  const isSignedIn = useSessionStore((s) => !!s.accessToken);

  if (isSignedIn) return <Redirect href="/dashboard" />;
  // The website opens on the landing page; the mobile app keeps its onboarding flow.
  if (Platform.OS === "web") return <LandingPage />;
  if (!hasOnboarded) return <Redirect href="/onboarding" />;
  if (!hasAccount) return <Redirect href="/signup" />;
  return <Redirect href="/login" />;
}
