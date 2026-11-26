import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export const currencies = ["NGN", "USD", "GBP"] as const;
export type Currency = (typeof currencies)[number];

const symbols: Record<Currency, string> = { NGN: "₦", USD: "$", GBP: "£" };

type PreferencesState = {
  currency: Currency;
  renewalReminders: boolean;
  setCurrency: (currency: Currency) => void;
  setRenewalReminders: (enabled: boolean) => void;
};

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      currency: "NGN",
      renewalReminders: true,
      setCurrency: (currency) => set({ currency }),
      setRenewalReminders: (renewalReminders) => set({ renewalReminders }),
    }),
    {
      name: "subwatch-preferences",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ currency, renewalReminders }) => ({ currency, renewalReminders }),
    },
  ),
);

// Preview only: swaps the currency symbol without converting the amount.
export const useCurrencyFormatter = () => {
  const currency = usePreferencesStore((s) => s.currency);
  const symbol = symbols[currency];
  return useCallback(
    (value: string | number) =>
      typeof value === "number"
        ? `${symbol}${value.toLocaleString("en-NG")}`
        : value.replace(/^[₦$£]/, symbol),
    [symbol],
  );
};
