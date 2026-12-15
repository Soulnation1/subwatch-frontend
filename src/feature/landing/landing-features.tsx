import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

import { L, useBreakpoint } from "./landing-theme";
import { Container, Heading, SectionHeader } from "./landing-ui";

const FEATURES: { icon: keyof typeof Ionicons.glyphMap; title: string; body: string }[] = [
  {
    icon: "albums-outline",
    title: "Subscription management",
    body: "Keep every recurring plan in one organized list. Edit, pause, cancel, reactivate or mark a plan as renewed. Pausing freezes the time left until you resume.",
  },
  {
    icon: "wallet-outline",
    title: "Interactive analytics",
    body: "See monthly and yearly costs, and a 12-month forecast of expected spend. Tap any chart to see the plans behind it.",
  },
  {
    icon: "calendar-outline",
    title: "Upcoming payments",
    body: "Know what renews next and how many days are left. Overdue payments are flagged in red, listed first and counted on your dashboard so nothing slips.",
  },
  {
    icon: "swap-horizontal-outline",
    title: "Multi-currency support",
    body: "Choose NGN, USD, GBP, EUR, CAD or GHS as your display currency and see your totals converted into it.",
  },
  {
    icon: "repeat-outline",
    title: "Billing cycle management",
    body: "Daily (every 1 to 6 days), weekly, monthly, quarterly or yearly. Renewal dates move to the next cycle when you renew.",
  },
  {
    icon: "color-palette-outline",
    title: "Account personalization",
    body: "Update your name, add, change or remove your photo, pick a display currency, and choose a theme, custom colors and text size.",
  },
];

export default function LandingFeatures() {
  const { isMobile, isDesktop } = useBreakpoint();
  const columns = isDesktop ? 3 : isMobile ? 1 : 2;

  return (
    <View style={[styles.section, { paddingVertical: isMobile ? 64 : 96 }]}>
      <Container>
        <SectionHeader
          eyebrow="Features"
          title="Everything you need to manage recurring costs"
          body="Simple tools that cover the full life of a subscription, from the day you add it to the day you cancel."
        />
        <View style={styles.grid}>
          {FEATURES.map((f) => (
            <View
              key={f.title}
              role="article"
              style={[
                styles.card,
                {
                  width: columns === 1 ? "100%" : columns === 2 ? "48.9%" : "32.2%",
                  flexDirection: isMobile ? "row" : "column",
                  alignItems: isMobile ? "flex-start" : "stretch",
                },
              ]}
            >
              <View style={styles.icon}>
                <Ionicons name={f.icon} size={22} color={L.brand} />
              </View>
              <View style={{ flex: isMobile ? 1 : undefined, gap: 6 }}>
                <Heading level={3} style={styles.title}>
                  {f.title}
                </Heading>
                <Text style={styles.body}>{f.body}</Text>
              </View>
            </View>
          ))}
        </View>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { backgroundColor: L.white },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 18 },
  card: {
    gap: 16,
    padding: 24,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: L.border,
    backgroundColor: L.white,
    boxShadow: "0 1px 2px rgba(11, 31, 22, 0.04), 0 12px 32px -20px rgba(11, 31, 22, 0.18)",
  },
  icon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: "#E6F1EC",
    alignItems: "center",
    justifyContent: "center",
  },
  title: { color: L.ink, fontSize: 18, fontWeight: "700" },
  body: { color: L.muted, fontSize: 15, lineHeight: 23 },
});
