export type ThemeName = "emerald" | "ocean" | "midnight";

export type ThemePalette = {
  label: string;
  accent: string;
  background: string;
  card: string;
  text: string;
  textSecondary: string;
  onAccent: string;
  border: string;
};

export type ColorKey = "accent" | "background" | "card" | "text" | "textSecondary";

export const COLOR_KEYS: ColorKey[] = ["accent", "background", "card", "text", "textSecondary"];

export const themes: Record<ThemeName, ThemePalette> = {
  emerald: {
    label: "Emerald",
    accent: "#126745",
    background: "#f8faf7",
    card: "#ffffff",
    text: "#14251b",
    textSecondary: "#4b5d52",
    onAccent: "#ffffff",
    border: "#dfe6e1",
  },
  ocean: {
    label: "Ocean",
    accent: "#1467a3",
    background: "#f3f8fc",
    card: "#ffffff",
    text: "#14283b",
    textSecondary: "#455a6d",
    onAccent: "#ffffff",
    border: "#d9e4ee",
  },
  midnight: {
    label: "Midnight",
    accent: "#4dd4ab",
    background: "#101a20",
    card: "#1c2931",
    text: "#f4f8f7",
    textSecondary: "#b9cac7",
    onAccent: "#101a20",
    border: "#33444d",
  },
};

export type TextSize = "compact" | "default" | "large";

export const textScales: Record<TextSize, number> = {
  compact: 0.9,
  default: 1,
  large: 1.15,
};
