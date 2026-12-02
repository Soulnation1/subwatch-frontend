import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export const currencies = ["NGN", "USD", "GBP", "EUR", "CAD", "GHS"] as const;
export type Currency = (typeof currencies)[number];

const symbols: Record<Currency, string> = {
  NGN: "₦",
  USD: "$",
  GBP: "£",
  EUR: "€",
  CAD: "CA$",
  GHS: "GH₵",
};

export const isCurrency = (value: string): value is Currency =>
  (currencies as readonly string[]).includes(value);

export const formatAmount = (value: number, currency: string) => {
  const symbol = isCurrency(currency) ? symbols[currency] : `${currency} `;
  return `${symbol}${value.toLocaleString("en-NG", { maximumFractionDigits: 2 })}`;
};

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

// Formats in the given currency, or the user's preferred currency when omitted.
export const useCurrencyFormatter = () => {
  const preferred = usePreferencesStore((s) => s.currency);
  return useCallback(
    (value: number, currency: string = preferred) => formatAmount(value, currency),
    [preferred],
  );
};
