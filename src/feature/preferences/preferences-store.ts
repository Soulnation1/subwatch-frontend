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

const symbolFor = (currency: string) => (isCurrency(currency) ? symbols[currency] : `${currency} `);

export const formatAmount = (value: number, currency: string) =>
  `${symbolFor(currency)}${value.toLocaleString("en-NG", { maximumFractionDigits: 2 })}`;

const COMPACT_UNITS = [
  { size: 1e12, suffix: "T" },
  { size: 1e9, suffix: "B" },
  { size: 1e6, suffix: "M" },
  { size: 1e3, suffix: "K" },
];

// Short form for tight spaces such as chart axes, e.g. "$37.2B".
export const formatCompactAmount = (value: number, currency: string) => {
  const unit = COMPACT_UNITS.find(({ size }) => Math.abs(value) >= size);
  const short = unit
    ? `${Number((value / unit.size).toFixed(1))}${unit.suffix}`
    : value.toLocaleString("en-NG", { maximumFractionDigits: 0 });
  return `${symbolFor(currency)}${short}`;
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

export const useCompactCurrencyFormatter = () => {
  const preferred = usePreferencesStore((s) => s.currency);
  return useCallback(
    (value: number, currency: string = preferred) => formatCompactAmount(value, currency),
    [preferred],
  );
};
