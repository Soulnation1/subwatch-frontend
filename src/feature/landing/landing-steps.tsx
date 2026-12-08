import { StyleSheet, Text, View } from "react-native";

import { L, useBreakpoint } from "./landing-theme";
import { Container, Heading, SectionHeader } from "./landing-ui";

const STEPS = [
  { title: "Create your account", body: "Sign up with your name, email and a password to set up your SubWatch account." },
  { title: "Add your subscriptions", body: "Enter each plan's name, cost, category, billing cycle and next renewal date." },
  { title: "Stay in control", body: "Follow your spending, subscription activity and upcoming payments from your dashboard." },
];

export default function LandingSteps() {
  const { isMobile, isDesktop } = useBreakpoint();

  return (
    <View style={[styles.section, { paddingVertical: isMobile ? 64 : 96 }]}>
      <Container>
        <SectionHeader eyebrow="How it works" title="Up and running in three steps" />
        <View role="list" style={{ flexDirection: isDesktop ? "row" : "column", gap: isDesktop ? 24 : 0 }}>
          {STEPS.map((s, i) => {
            const last = i === STEPS.length - 1;
            return (
              <View
                key={s.title}
                role="listitem"
                style={{ flex: isDesktop ? 1 : undefined, flexDirection: isDesktop ? "column" : "row", gap: isDesktop ? 18 : 18 }}
              >
                <View style={{ flexDirection: isDesktop ? "row" : "column", alignItems: "center" }}>
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{i + 1}</Text>
                  </View>
                  {!last ? (
                    <View
                      aria-hidden
                      style={
                        isDesktop
                          ? [styles.line, { height: 2, flex: 1, marginLeft: 16 }]
                          : [styles.line, { width: 2, flex: 1, minHeight: 28, marginVertical: 8 }]
                      }
                    />
                  ) : null}
                </View>
                <View style={{ flex: 1, gap: 6, paddingBottom: isDesktop || last ? 0 : 28, paddingRight: isDesktop ? 16 : 0 }}>
                  <Heading level={3} style={styles.title}>
                    {s.title}
                  </Heading>
                  <Text style={styles.body}>{s.body}</Text>
                </View>
              </View>
            );
          })}
        </View>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { backgroundColor: L.white },
  badge: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: L.brand,
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 10px 24px -10px rgba(20, 103, 70, 0.6)",
  },
  badgeText: { color: L.white, fontSize: 20, fontWeight: "800" },
  line: { backgroundColor: "#CFE3D9", borderRadius: 2 },
  title: { color: L.ink, fontSize: 19, fontWeight: "700" },
  body: { color: L.muted, fontSize: 15, lineHeight: 23 },
});
