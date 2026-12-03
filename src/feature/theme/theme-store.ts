import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useMemo, useState } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { getContrastColor, normalizeHex } from "./color-utils";
import {
  textScales,
  themes,
  type ColorKey,
  type TextSize,
  type ThemeName,
  type ThemePalette,
} from "./themes";

type ThemeState = {
  themeName: ThemeName;
  textSize: TextSize;
  customColors: Partial<Record<ColorKey, string>>;
  setThemeName: (name: ThemeName) => void;
  setTextSize: (size: TextSize) => void;
  setCustomColor: (key: ColorKey, hex: string) => void;
  resetCustomColors: () => void;
};

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      themeName: "emerald",
      textSize: "default",
      customColors: {},
      setThemeName: (themeName) => set({ themeName, customColors: {} }),
      setTextSize: (textSize) => set({ textSize }),
      setCustomColor: (key, hex) => {
        const normalized = normalizeHex(hex);
        if (!normalized) return;
        set((s) => ({ customColors: { ...s.customColors, [key]: normalized } }));
      },
      resetCustomColors: () => set({ customColors: {} }),
    }),
    {
      name: "subwatch-theme",
      version: 1,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ themeName, textSize, customColors }) => ({
        themeName,
        textSize,
        customColors,
      }),
      // Old persisted data has no customColors; fall back to the default.
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<ThemeState>;
        return {
          ...current,
          ...p,
          customColors:
            p.customColors && typeof p.customColors === "object" ? p.customColors : {},
        };
      },
    },
  ),
);

export const useThemePalette = (): ThemePalette => {
  const themeName = useThemeStore((s) => s.themeName);
  const customColors = useThemeStore((s) => s.customColors);
  return useMemo(() => {
    const base = themes[themeName] ?? themes.emerald;
    const merged: ThemePalette = { ...base, ...customColors };
    if (customColors.accent) merged.onAccent = getContrastColor(customColors.accent);
    return merged;
  }, [themeName, customColors]);
};

export type AppColors = ReturnType<typeof toAppColors>;

const toAppColors = (t: ThemePalette) => ({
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
});

export const useColors = () => {
  const palette = useThemePalette();
  return useMemo(() => toAppColors(palette), [palette]);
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
