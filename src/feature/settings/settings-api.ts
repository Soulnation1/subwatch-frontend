import { api } from "@/lib/api";
import type { Currency } from "@/feature/preferences/preferences-store";

export type ThemeSetting = "LIGHT" | "DARK" | "SYSTEM";

export type Settings = { theme: ThemeSetting; currency: Currency; renewalReminders: boolean };

export const getSettings = () => api<Settings>("/api/settings");

export const updateSettings = (changes: Partial<Settings>) =>
  api<Settings>("/api/settings", { method: "PATCH", body: changes });
