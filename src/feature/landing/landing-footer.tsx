import { Link } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useAccountStore } from "@/feature/onboarding/account-store";
import { focusRing, L, useBreakpoint, type SectionId } from "./landing-theme";
import { Container, CtaLink, Glow, Heading, LogoMark, type WebPressState } from "./landing-ui";

export function LandingCta() {
  const { isMobile } = useBreakpoint();
  return (
    <View style={{ backgroundColor: L.surface, paddingBottom: isMobile ? 64 : 96 }}>
      <Container>
        <View style={[styles.card, { paddingVertical: isMobile ? 44 : 64, paddingHorizontal: isMobile ? 22 : 48 }]}>
          <Glow color={L.glow} cx="85%" cy="10%" r="45%" opacity={0.35} />
          <Glow color={L.deeper} cx="10%" cy="100%" r="50%" opacity={0.6} />
          <View style={{ alignItems: "center", gap: 16 }}>
            <Heading
              level={2}
              style={[styles.title, { fontSize: isMobile ? 28 : 40, lineHeight: isMobile ? 34 : 48 }]}
            >
              Take control of your subscriptions today.
            </Heading>
            <Text style={styles.body}>
              Bring your recurring expenses together and get a clearer picture of where your money goes.
            </Text>
            <View style={{ flexDirection: isMobile ? "column" : "row", gap: 12, marginTop: 8, alignSelf: isMobile ? "stretch" : "center" }}>
              <CtaLink href="/signup" label="Get Started" variant="light" icon="arrow-forward" />
              <CtaLink href="/login" label="I already have an account" variant="ghostDark" />
            </View>
          </View>
        </View>
      </Container>
    </View>
  );
}

const SECTION_LINKS: { id: SectionId; label: string }[] = [
  { id: "features", label: "Features" },
  { id: "screens", label: "App screens" },
  { id: "how-it-works", label: "How It Works" },
  { id: "faq", label: "FAQ" },
];

function FooterLink({ label, onPress, href }: { label: string; onPress?: () => void; href?: "/signup" | "/login" }) {
  const pressable = (
    <Pressable
      role="link"
      onPress={onPress}
      style={(s: WebPressState) => [{ borderRadius: 6, alignSelf: "flex-start" }, focusRing(s.focused)]}
    >
      {(s) => (
        <Text style={[styles.footerLink, (s as WebPressState).hovered && { color: L.white }]}>{label}</Text>
      )}
    </Pressable>
  );
  if (!href) return pressable;
  return (
    <Link href={href} asChild onPress={() => useAccountStore.getState().completeOnboarding()}>
      {pressable}
    </Link>
  );
}

export function LandingFooter({ onNavigate }: { onNavigate: (id: SectionId) => void }) {
  const { isMobile } = useBreakpoint();
  return (
    <View role="contentinfo" style={styles.footer}>
      <Container>
        <View style={{ flexDirection: isMobile ? "column" : "row", justifyContent: "space-between", gap: 36 }}>
          <View style={{ gap: 12, maxWidth: 340 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              <LogoMark size={30} />
              <Text style={styles.brand}>SubWatch</Text>
            </View>
            <Text style={styles.desc}>
              The mobile app that keeps your subscriptions, recurring costs and renewal dates in one place.
            </Text>
          </View>
          <View style={{ flexDirection: "row", gap: 64 }}>
            <View role="navigation" aria-label="Footer" style={{ gap: 12 }}>
              <Text style={styles.colTitle}>Product</Text>
              {SECTION_LINKS.map((l) => (
                <FooterLink key={l.id} label={l.label} onPress={() => onNavigate(l.id)} />
              ))}
            </View>
            <View style={{ gap: 12 }}>
              <Text style={styles.colTitle}>Account</Text>
              <FooterLink label="Sign up" href="/signup" />
              <FooterLink label="Log in" href="/login" />
            </View>
          </View>
        </View>
        <View style={styles.bottom}>
          <Text style={styles.copy}>© {new Date().getFullYear()} SubWatch. All rights reserved.</Text>
        </View>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 28,
    overflow: "hidden",
    backgroundColor: L.brand,
    boxShadow: "0 40px 80px -40px rgba(20, 103, 70, 0.7)",
  },
  title: { color: L.white, fontWeight: "800", textAlign: "center", letterSpacing: -0.5, maxWidth: 680 },
  body: { color: "#D6E9DF", fontSize: 17, lineHeight: 26, textAlign: "center", maxWidth: 560 },
  footer: { backgroundColor: L.deeper, paddingTop: 56, paddingBottom: 28 },
  brand: { color: L.white, fontSize: 19, fontWeight: "800" },
  desc: { color: L.onDarkMuted, fontSize: 14.5, lineHeight: 22 },
  colTitle: { color: L.white, fontSize: 14, fontWeight: "700", letterSpacing: 0.4, marginBottom: 2 },
  footerLink: { color: L.onDarkMuted, fontSize: 14.5 },
  bottom: { marginTop: 40, paddingTop: 22, borderTopWidth: 1, borderTopColor: L.darkBorder },
  copy: { color: "#7F978C", fontSize: 13 },
});
