import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useMemo, useState } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { textScales, themes, type TextSize, type ThemeName } from "./themes";

type ThemeState = {
  themeName: ThemeName;
  textSize: TextSize;
  setThemeName: (name: ThemeName) => void;
  setTextSize: (size: TextSize) => void;
};

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      themeName: "emerald",
      textSize: "default",
      setThemeName: (themeName) => set({ themeName }),
      setTextSize: (textSize) => set({ textSize }),
    }),
    {
      name: "subwatch-theme",
      version: 1,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ themeName, textSize }) => ({ themeName, textSize }),
    },
  ),
);

export type AppColors = ReturnType<typeof toAppColors>;

const toAppColors = (name: ThemeName) => {
  const t = themes[name];
  return {
    primary: t.accent,
    screen: t.background,
    surface: t.background,
    background: t.card,
    card: t.card,
    text: t.text,
    textMuted: t.textSecondary,
    onPrimary: t.onAccent,
    border: t.border,
    danger: "#DC2626",
  };
};

export const useColors = () => {
  const themeName = useThemeStore((s) => s.themeName);
  return useMemo(() => toAppColors(themeName), [themeName]);
};

export const useTextScale = () =>
  textScales[useThemeStore((s) => s.textSize)];

export const useThemeHydrated = () => useStoreHydrated(useThemeStore);

type PersistedStore = {
  persist: {
    hasHydrated: () => boolean;
    onFinishHydration: (fn: () => void) => () => void;
  };
};

export const useStoreHydrated = (store: PersistedStore) => {
  const [hydrated, setHydrated] = useState(store.persist.hasHydrated());

  useEffect(() => {
    const unsubscribe = store.persist.onFinishHydration(() => setHydrated(true));
    setHydrated(store.persist.hasHydrated());
    return unsubscribe;
  }, [store]);

  return hydrated;
};
