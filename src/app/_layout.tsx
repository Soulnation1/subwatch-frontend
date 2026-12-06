import { Stack, usePathname } from "expo-router";
import { setCurrentPath } from "@/lib/current-path";
import * as SplashScreen from "expo-splash-screen";
import { useCallback, useEffect, useState } from "react";
import { Platform } from "react-native";

import AnimatedSplash from "@/components/animated-splash";
import Toast from "@/components/ui/toast";
import { useAccountStore } from "@/feature/onboarding/account-store";
import { useSessionStore } from "@/feature/auth/session-store";
import { isDarkColor } from "@/feature/theme/color-utils";
import { useColors, useStoreHydrated, useThemeHydrated } from "@/feature/theme/theme-store";
import { queryClient } from "@/lib/query-client";
import { QueryClientProvider } from "@tanstack/react-query";
import { StatusBar } from "expo-status-bar";

SplashScreen.preventAutoHideAsync();

// Opened from a password reset email: go straight to the form, no splash.
const openedFromResetLink =
  Platform.OS === "web" &&
  typeof window !== "undefined" &&
  window.location.pathname.replace(/\/+$/, "") === "/reset-password";

export default function RootLayout() {
  const [ready, setReady] = useState(false);
  const [splashDone, setSplashDone] = useState(openedFromResetLink);
  const hydrated = useThemeHydrated();
  const accountHydrated = useStoreHydrated(useAccountStore);
  const sessionHydrated = useStoreHydrated(useSessionStore);
  const isSignedIn = useSessionStore((s) => !!s.accessToken);
  const { screen } = useColors();

  useEffect(() => {
    setReady(true);
    if (openedFromResetLink) SplashScreen.hide();
  }, []);

  const pathname = usePathname();
  useEffect(() => setCurrentPath(pathname), [pathname]);

  const handleFinish = useCallback(() => setSplashDone(true), []);
  const handleLayout = useCallback(() => SplashScreen.hide(), []);

  if (!ready || !hydrated || !accountHydrated || !sessionHydrated) return null;

  return (
    <QueryClientProvider client={queryClient}>
      <StatusBar style={isDarkColor(screen) ? "light" : "dark"} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Protected guard={isSignedIn}>
          <Stack.Screen name="dashboard" />
          <Stack.Screen name="add-subscription" />
          <Stack.Screen name="edit-subscription" />
        </Stack.Protected>
      </Stack>
      <Toast />
      {!splashDone && (
        <AnimatedSplash onFinish={handleFinish} onLayout={handleLayout} />
      )}
    </QueryClientProvider>
  );
}
