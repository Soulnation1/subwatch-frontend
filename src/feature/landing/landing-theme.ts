import { Platform, useWindowDimensions, type ViewStyle } from "react-native";

export const L = {
  ink: "#0B1F16",
  deep: "#062419",
  deeper: "#041A12",
  brand: "#146746",
  bright: "#1E9E6A",
  glow: "#4DD4AB",
  mint: "#C0D7CD",
  white: "#FFFFFF",
  surface: "#F4F7F5",
  border: "#E1E7E3",
  muted: "#51635A",
  onDarkMuted: "#A9C2B6",
  darkBorder: "rgba(192, 215, 205, 0.16)",
} as const;

export const MAX_WIDTH = 1160;
export const NAV_HEIGHT = 68;

export type SectionId = "features" | "screens" | "how-it-works" | "faq";

export function useBreakpoint() {
  const { width } = useWindowDimensions();
  return {
    width,
    isMobile: width < 640,
    isDesktop: width >= 1024,
  };
}

// Web-only hover/focus polish; native ignores these.
export const webTransition = (Platform.OS === "web"
  ? { transitionDuration: "180ms", transitionProperty: "background-color, border-color, transform, opacity" }
  : {}) as ViewStyle;

const isFocusVisible = () =>
  Platform.OS === "web" &&
  typeof document !== "undefined" &&
  !!document.activeElement?.matches?.(":focus-visible");

// Keyboard-only focus outline, so mouse clicks don't leave a ring behind.
export const focusRing = (focused?: boolean, color: string = L.glow): ViewStyle =>
  focused && isFocusVisible() ? { outlineColor: color, outlineStyle: "solid", outlineWidth: 2, outlineOffset: 3 } : {};
