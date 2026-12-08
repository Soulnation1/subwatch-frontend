import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { focusRing, L, NAV_HEIGHT, useBreakpoint, webTransition, type SectionId } from "./landing-theme";
import { Container, CtaLink, LogoMark, type WebPressState } from "./landing-ui";

const LINKS: { id: SectionId; label: string }[] = [
  { id: "features", label: "Features" },
  { id: "how-it-works", label: "How It Works" },
  { id: "faq", label: "FAQ" },
];

function NavLink({ label, onPress, block }: { label: string; onPress: () => void; block?: boolean }) {
  return (
    <Pressable
      role="link"
      onPress={onPress}
      style={(s: WebPressState) => [
        styles.link,
        block && styles.blockLink,
        { backgroundColor: s.hovered ? "rgba(255,255,255,0.08)" : "transparent" },
        webTransition,
        focusRing(s.focused),
      ]}
    >
      <Text style={[styles.linkText, block && { fontSize: 17 }]}>{label}</Text>
    </Pressable>
  );
}

export default function LandingNav({ onNavigate, onHome }: { onNavigate: (id: SectionId) => void; onHome: () => void }) {
  const { isDesktop } = useBreakpoint();
  const [open, setOpen] = useState(false);

  const go = (id: SectionId) => {
    setOpen(false);
    // Let the mobile menu collapse first so the target position is measured correctly.
    setTimeout(() => onNavigate(id), 50);
  };

  return (
    <View role="banner" style={styles.bar}>
      <Container>
        <View role="navigation" aria-label="Main" style={styles.row}>
          <Pressable
            role="link"
            aria-label="SubWatch home"
            onPress={() => {
              setOpen(false);
              onHome();
            }}
            style={(s: WebPressState) => [styles.brand, focusRing(s.focused)]}
          >
            <LogoMark size={32} />
            <Text style={styles.brandText}>SubWatch</Text>
          </Pressable>

          {isDesktop ? (
            <>
              <View style={styles.links}>
                {LINKS.map((l) => (
                  <NavLink key={l.id} label={l.label} onPress={() => go(l.id)} />
                ))}
              </View>
              <View style={styles.actions}>
                <CtaLink href="/login" label="Log in" variant="ghostDark" compact />
                <CtaLink href="/signup" label="Get Started" variant="light" compact />
              </View>
            </>
          ) : (
            <Pressable
              role="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onPress={() => setOpen((v) => !v)}
              style={(s: WebPressState) => [styles.menuButton, focusRing(s.focused)]}
            >
              <Ionicons name={open ? "close" : "menu"} size={26} color={L.white} />
            </Pressable>
          )}
        </View>

        {!isDesktop && open ? (
          <View style={styles.panel}>
            {LINKS.map((l) => (
              <NavLink key={l.id} label={l.label} onPress={() => go(l.id)} block />
            ))}
            <View style={styles.panelActions}>
              <CtaLink href="/login" label="Log in" variant="ghostDark" />
              <CtaLink href="/signup" label="Get Started" variant="light" />
            </View>
          </View>
        ) : null}
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: "rgba(4, 26, 18, 0.94)",
    borderBottomWidth: 1,
    borderBottomColor: L.darkBorder,
    backdropFilter: "blur(12px)",
  },
  row: { height: NAV_HEIGHT, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  brand: { flexDirection: "row", alignItems: "center", gap: 10, borderRadius: 8 },
  brandText: { color: L.white, fontSize: 20, fontWeight: "800", letterSpacing: -0.3 },
  links: { flexDirection: "row", gap: 4 },
  link: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 999 },
  blockLink: { paddingVertical: 14, borderRadius: 12 },
  linkText: { color: "#DDE9E3", fontSize: 15, fontWeight: "600" },
  actions: { flexDirection: "row", alignItems: "center", gap: 10 },
  menuButton: { padding: 6, borderRadius: 10 },
  panel: { paddingTop: 4, paddingBottom: 20, gap: 2, borderTopWidth: 1, borderTopColor: L.darkBorder },
  panelActions: { gap: 10, marginTop: 12 },
});
