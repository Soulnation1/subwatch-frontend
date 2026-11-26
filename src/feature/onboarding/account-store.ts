import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type AccountState = {
  hasOnboarded: boolean;
  hasAccount: boolean;
  completeOnboarding: () => void;
  markHasAccount: () => void;
};

export const useAccountStore = create<AccountState>()(
  persist(
    (set) => ({
      hasOnboarded: false,
      hasAccount: false,
      completeOnboarding: () => set({ hasOnboarded: true }),
      markHasAccount: () => set({ hasAccount: true }),
    }),
    { name: "subwatch-account", storage: createJSONStorage(() => AsyncStorage) },
  ),
);