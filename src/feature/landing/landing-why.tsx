import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

import { L, useBreakpoint } from "./landing-theme";
import { Container, Eyebrow, Glow, Heading } from "./landing-ui";

const PROBLEMS: { icon: keyof typeof Ionicons.glyphMap; problem: string; answer: string }[] = [
  {
    icon: "eye-off-outline",
    problem: "Forgotten subscriptions",
    answer: "Every plan you add lives in one list, so nothing renews quietly out of sight.",
  },
  {
    icon: "calendar-clear-outline",
    problem: "Too many billing dates",
    answer: "Upcoming renewals are sorted by date, with a countdown to your next payment.",
  },
  {
    icon: "help-circle-outline",
    problem: "No clear total",
    answer: "Monthly and yearly totals, plus a category breakdown, show where your money goes.",
  },
  {
    icon: "globe-outline",
    problem: "Different currencies",
    answer: "Amounts are converted into the display currency you choose, so totals add up.",
  },
];

const SECURITY: { icon: keyof typeof Ionicons.glyphMap; title: string; body: string }[] = [
  { icon: "log-in-outline", title: "Secure sign-in", body: "Email and password sign-in, with signed session tokens that expire." },
  { icon: "key-outline", title: "Hashed passwords", body: "Passwords are hashed before they're stored, never kept in plain text." },
  { icon: "person-circle-outline", title: "Private to you", body: "Your subscriptions and profile are only available to your own signed-in account." },
  { icon: "mail-outline", title: "Safe password resets", body: "Reset links are sent to your email and expire after 15 minutes." },
];

export default function LandingWhy() {
  const { isMobile, isDesktop } = useBreakpoint();

  return (
    <View style={[styles.section, { paddingVertical: isMobile ? 64 : 96 }]}>
      <Glow color={L.bright} cx="0%" cy="100%" r="45%" opacity={0.3} />
      <Glow color={L.glow} cx="100%" cy="0%" r="35%" opacity={0.14} />
      <Container style={{ flexDirection: isDesktop ? "row" : "column", gap: isDesktop ? 56 : 40 }}>
        <View style={{ flex: isDesktop ? 1.15 : undefined, gap: 28 }}>
          <View style={{ gap: 14, alignItems: "flex-start" }}>
            <View style={{ alignSelf: "flex-start" }}>
              <Eyebrow label="Why SubWatch" dark />
            </View>
            <Heading level={2} style={[styles.h2, { fontSize: isMobile ? 28 : 38, lineHeight: isMobile ? 34 : 46 }]}>
              Recurring costs are easy to lose track of
            </Heading>
            <Text style={styles.lead}>
              Streaming, music, software, cloud storage, memberships. SubWatch brings them into one place so you always
              know what you pay for and when.
            </Text>
          </View>
          <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 22 }}>
            {PROBLEMS.map((p) => (
              <View key={p.problem} style={{ width: isMobile ? "100%" : "47%", flexDirection: "row", gap: 14 }}>
                <View style={styles.problemIcon}>
                  <Ionicons name={p.icon} size={20} color={L.glow} />
                </View>
                <View style={{ flex: 1, gap: 4 }}>
                  <Heading level={3} style={styles.problemTitle}>
                    {p.problem}
                  </Heading>
                  <Text style={styles.problemBody}>{p.answer}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={[styles.securityCard, { flex: isDesktop ? 1 : undefined, padding: isMobile ? 22 : 30 }]}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 6 }}>
            <View style={styles.shield}>
              <Ionicons name="shield-checkmark" size={22} color={L.deeper} />
            </View>
            <Heading level={2} style={styles.securityTitle}>
              Your account, protected
            </Heading>
          </View>
          <Text style={[styles.problemBody, { marginBottom: 8 }]}>
            Your subscription data belongs to your account, and the app is built to keep it that way.
          </Text>
          {SECURITY.map((s, i) => (
            <View key={s.title} style={[styles.securityRow, i > 0 && { borderTopWidth: 1, borderTopColor: L.darkBorder }]}>
              <Ionicons name={s.icon} size={20} color={L.glow} />
              <View style={{ flex: 1, gap: 2 }}>
                <Heading level={3} style={styles.securityItemTitle}>
                  {s.title}
                </Heading>
                <Text style={styles.problemBody}>{s.body}</Text>
              </View>
            </View>
          ))}
        </View>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { backgroundColor: L.deep, overflow: "hidden" },
  h2: { color: L.white, fontWeight: "800", letterSpacing: -0.5 },
  lead: { color: L.onDarkMuted, fontSize: 17, lineHeight: 26, maxWidth: 560 },
  problemIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "rgba(77, 212, 171, 0.1)",
    borderWidth: 1,
    borderColor: "rgba(77, 212, 171, 0.25)",
    alignItems: "center",
    justifyContent: "center",
  },
  problemTitle: { color: L.white, fontSize: 16, fontWeight: "700" },
  problemBody: { color: L.onDarkMuted, fontSize: 14.5, lineHeight: 22 },
  securityCard: {
    alignSelf: "flex-start",
    width: "100%",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: L.darkBorder,
    backgroundColor: "rgba(255, 255, 255, 0.04)",
    gap: 4,
  },
  shield: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: L.glow,
    alignItems: "center",
    justifyContent: "center",
  },
  securityTitle: { color: L.white, fontSize: 21, fontWeight: "800", flex: 1 },
  securityRow: { flexDirection: "row", gap: 14, paddingVertical: 14 },
  securityItemTitle: { color: L.white, fontSize: 15.5, fontWeight: "700" },
});
