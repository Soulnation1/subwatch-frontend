import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useCallback, useEffect, useState } from "react";

import AnimatedSplash from "@/components/animated-splash";
import { useThemeHydrated, useThemeStore } from "@/feature/theme/theme-store";
import { StatusBar } from "expo-status-bar";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [ready, setReady] = useState(false);
  const [splashDone, setSplashDone] = useState(false);
  const hydrated = useThemeHydrated();
  const themeName = useThemeStore((s) => s.themeName);

  useEffect(() => {
    setReady(true);
  }, []);

  const handleFinish = useCallback(() => setSplashDone(true), []);
  const handleLayout = useCallback(() => SplashScreen.hide(), []);

  if (!ready || !hydrated) return null;

  return (
    <>
      <StatusBar style={themeName === "midnight" ? "light" : "dark"} />
      <Stack screenOptions={{ headerShown: false }} />
      {!splashDone && (
        <AnimatedSplash onFinish={handleFinish} onLayout={handleLayout} />
      )}
    </>
  );
}
