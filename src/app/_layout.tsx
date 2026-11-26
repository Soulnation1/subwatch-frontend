import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useCallback, useEffect, useState } from "react";

import AnimatedSplash from "@/components/animated-splash";
import Toast from "@/components/ui/toast";
import { useAccountStore } from "@/feature/onboarding/account-store";
import { useStoreHydrated, useThemeHydrated, useThemeStore } from "@/feature/theme/theme-store";
import { queryClient } from "@/lib/query-client";
import { QueryClientProvider } from "@tanstack/react-query";
import { StatusBar } from "expo-status-bar";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [ready, setReady] = useState(false);
  const [splashDone, setSplashDone] = useState(false);
  const hydrated = useThemeHydrated();
  const accountHydrated = useStoreHydrated(useAccountStore);
  const themeName = useThemeStore((s) => s.themeName);

  useEffect(() => {
    setReady(true);
  }, []);

  const handleFinish = useCallback(() => setSplashDone(true), []);
  const handleLayout = useCallback(() => SplashScreen.hide(), []);

  if (!ready || !hydrated || !accountHydrated) return null;

  return (
    <QueryClientProvider client={queryClient}>
      <StatusBar style={themeName === "midnight" ? "light" : "dark"} />
      <Stack screenOptions={{ headerShown: false }} />
      <Toast />
      {!splashDone && (
        <AnimatedSplash onFinish={handleFinish} onLayout={handleLayout} />
      )}
    </QueryClientProvider>
  );
}
