import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useCallback, useEffect, useState } from "react";

import AnimatedSplash from "@/components/animated-splash";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [ready, setReady] = useState(false);
  const [splashDone, setSplashDone] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  const handleFinish = useCallback(() => setSplashDone(true), []);
  const handleLayout = useCallback(() => SplashScreen.hide(), []);

  if (!ready) return null;

  return (
    <>
      <Stack screenOptions={{ headerShown: false }} />
      {!splashDone && (
        <AnimatedSplash onFinish={handleFinish} onLayout={handleLayout} />
      )}
    </>
  );
}
