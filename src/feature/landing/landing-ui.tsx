import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Link } from "expo-router";
import { useId, type ReactNode } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type PressableStateCallbackType,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from "react-native";
import Svg, { Defs, RadialGradient, Rect, Stop } from "react-native-svg";

import { useAccountStore } from "@/feature/onboarding/account-store";
import { focusRing, L, MAX_WIDTH, useBreakpoint, webTransition } from "./landing-theme";

export type WebPressState = PressableStateCallbackType & { hovered?: boolean; focused?: boolean };

export function Container({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const { isMobile } = useBreakpoint();
  return (
    <View style={[{ width: "100%", maxWidth: MAX_WIDTH, alignSelf: "center", paddingHorizontal: isMobile ? 20 : 32 }, style]}>
      {children}
    </View>
  );
}

export function Heading({
  level,
  children,
  style,
}: {
  level: 1 | 2 | 3;
  children: ReactNode;
  style?: StyleProp<TextStyle>;
}) {
  return (
    <Text role="heading" aria-level={level} style={style}>
      {children}
    </Text>
  );
}

export function Eyebrow({ label, dark }: { label: string; dark?: boolean }) {
  return (
    <View
      style={[
        styles.eyebrow,
        dark
          ? { backgroundColor: "rgba(77, 212, 171, 0.12)", borderColor: "rgba(77, 212, 171, 0.35)" }
          : { backgroundColor: "#E6F1EC", borderColor: "#CFE3D9" },
      ]}
    >
      <Text style={[styles.eyebrowText, { color: dark ? L.glow : L.brand }]}>{label}</Text>
    </View>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  body,
  dark,
}: {
  eyebrow: string;
  title: string;
  body?: React.ReactNode;
  dark?: boolean;
}) {
  const { isMobile } = useBreakpoint();
  return (
    <View style={{ alignItems: "center", gap: 14, marginBottom: isMobile ? 32 : 48 }}>
      <Eyebrow label={eyebrow} dark={dark} />
      <Heading
        level={2}
        style={[styles.h2, { fontSize: isMobile ? 28 : 38, lineHeight: isMobile ? 34 : 46, color: dark ? L.white : L.ink }]}
      >
        {title}
      </Heading>
      {body ? (
        <Text style={[styles.lead, { color: dark ? L.onDarkMuted : L.muted }]}>{body}</Text>
      ) : null}
    </View>
  );
}

/** Soft radial light used behind sections. Positions are percentages of the parent. */
export function Glow({ color, cx, cy, r, opacity = 0.5 }: { color: string; cx: string; cy: string; r: string; opacity?: number }) {
  const id = `glow${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <Svg width="100%" height="100%" style={StyleSheet.absoluteFill} pointerEvents="none" aria-hidden>
      <Defs>
        <RadialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits="userSpaceOnUse">
          <Stop offset="0" stopColor={color} stopOpacity={opacity} />
          <Stop offset="1" stopColor={color} stopOpacity={0} />
        </RadialGradient>
      </Defs>
      <Rect x="0" y="0" width="100%" height="100%" fill={`url(#${id})`} />
    </Svg>
  );
}

type CtaVariant = "light" | "brand" | "ghostDark" | "ghostLight";

const CTA_COLORS: Record<CtaVariant, { bg: string; hover: string; text: string; border: string }> = {
  light: { bg: L.white, hover: "#E8F3EE", text: L.brand, border: L.white },
  brand: { bg: L.brand, hover: "#0F5539", text: L.white, border: L.brand },
  ghostDark: { bg: "transparent", hover: "rgba(255,255,255,0.08)", text: L.white, border: "rgba(255,255,255,0.35)" },
  ghostLight: { bg: "transparent", hover: "#EEF4F1", text: L.ink, border: L.border },
};

function CtaBody({ label, variant, icon, state, compact }: { label: string; variant: CtaVariant; icon?: keyof typeof Ionicons.glyphMap; state: WebPressState; compact?: boolean }) {
  const c = CTA_COLORS[variant];
  return (
    <View
      style={[
        styles.cta,
        compact && { paddingVertical: 10, paddingHorizontal: 18 },
        { backgroundColor: state.hovered || state.pressed ? c.hover : c.bg, borderColor: c.border },
        webTransition,
      ]}
    >
      <Text style={[styles.ctaText, compact && { fontSize: 15 }, { color: c.text }]}>{label}</Text>
      {icon ? <Ionicons name={icon} size={compact ? 16 : 18} color={c.text} /> : null}
    </View>
  );
}

/** A real link (<a> on web) to the signup or login screen. */
export function CtaLink({
  href,
  label,
  variant,
  icon,
  compact,
}: {
  href: "/signup" | "/login";
  label: string;
  variant: CtaVariant;
  icon?: keyof typeof Ionicons.glyphMap;
  compact?: boolean;
}) {
  return (
    <Link href={href} asChild onPress={() => useAccountStore.getState().completeOnboarding()}>
      <Pressable style={(s: WebPressState) => [styles.ctaWrap, focusRing(s.focused, variant === "brand" || variant === "ghostLight" ? L.brand : L.glow)]}>
        {(s) => <CtaBody label={label} variant={variant} icon={icon} state={s as WebPressState} compact={compact} />}
      </Pressable>
    </Link>
  );
}

/** A button that scrolls to a section on the page. */
export function CtaButton({
  label,
  variant,
  icon,
  onPress,
}: {
  label: string;
  variant: CtaVariant;
  icon?: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
}) {
  return (
    <Pressable role="button" onPress={onPress} style={(s: WebPressState) => [styles.ctaWrap, focusRing(s.focused)]}>
      {(s) => <CtaBody label={label} variant={variant} icon={icon} state={s as WebPressState} />}
    </Pressable>
  );
}

export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <Image
      source={require("../../../assets/images/logo.png")}
      style={{ width: size, height: size }}
      contentFit="contain"
      accessible={false}
    />
  );
}

const styles = StyleSheet.create({
  eyebrow: {
    alignSelf: "center",
    borderWidth: 1,
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  eyebrowText: { fontSize: 12, fontWeight: "700", letterSpacing: 1.2, textTransform: "uppercase" },
  h2: { fontWeight: "800", textAlign: "center", letterSpacing: -0.5, maxWidth: 760 },
  lead: { fontSize: 17, lineHeight: 26, textAlign: "center", maxWidth: 620 },
  ctaWrap: { borderRadius: 999 },
  cta: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 999,
    borderWidth: 1.5,
    paddingVertical: 14,
    paddingHorizontal: 26,
  },
  ctaText: { fontSize: 16, fontWeight: "700" },
});
