import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type ReturnTo = { path: string; userId: string };

type SessionState = {
  accessToken: string | null;
  userId: string | null;
  // Where an expired session left off, and whose it was.
  returnTo: ReturnTo | null;
  setSession: (token: string, userId: string) => void;
  clearReturnTo: () => void;
  expireSession: (path: string | null) => void;
  clearSession: () => void;
};

export const useSessionStore = create<SessionState>()(
  persist(
    (set, get) => ({
      accessToken: null,
      userId: null,
      returnTo: null,
      setSession: (accessToken, userId) => set({ accessToken, userId }),
      clearReturnTo: () => set({ returnTo: null }),
      expireSession: (path) => {
        const { userId } = get();
        set({
          accessToken: null,
          userId: null,
          returnTo: path && userId ? { path, userId } : null,
        });
      },
      clearSession: () => set({ accessToken: null, userId: null, returnTo: null }),
    }),
    { name: "subwatch-session", storage: createJSONStorage(() => AsyncStorage) },
  ),
);
