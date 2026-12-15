import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import Animated, { FadeIn } from "react-native-reanimated";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { focusRing, L, useBreakpoint, webTransition } from "./landing-theme";
import { Container, Glow, SectionHeader, type WebPressState } from "./landing-ui";
import PhoneFrame, { SCREENSHOTS } from "./phone-frame";

const SCREENS = [
  {
    key: "dashboard",
    label: "Dashboard",
    icon: "home-outline",
    title: "Your money at a glance",
    body: "Monthly spending, the yearly total, active plans and the days until your next payment, with upcoming renewals right below.",
    image: SCREENSHOTS.dashboard,
    alt: "SubWatch dashboard with monthly spending, active plans and upcoming renewals",
  },
  {
    key: "subscriptions",
    label: "Subscriptions",
    icon: "card-outline",
    title: "Every plan in one list",
    body: "Each subscription with its price, billing cycle and renewal countdown. Overdue plans come first, and status dots show what's active, paused or cancelled.",
    image: SCREENSHOTS.subscriptions,
    alt: "SubWatch subscriptions list with prices, billing cycles and renewal countdowns",
  },
  {
    key: "analytics",
    label: "Analytics",
    icon: "bar-chart-outline",
    title: "See where it goes",
    body: "Switch between monthly and yearly totals, and see your spending split by category and your plans by status. Tap a chart to see the plans behind it.",
    image: SCREENSHOTS.analytics,
    alt: "SubWatch analytics with total monthly cost and a category share chart",
  },
  {
    key: "forecast",
    label: "Forecast",
    icon: "trending-up-outline",
    title: "Know what's coming",
    body: "See your expected spend for the next 12 months. Tap any month to see which plans are billed in it.",
    image: SCREENSHOTS.analyticsForecast,
    alt: "SubWatch expected spend by month bar chart with a month selected and the plans billed in it",
  },
  {
    key: "add",
    label: "Add subscription",
    icon: "add-circle-outline",
    title: "Add one in seconds",
    body: "Pick a category, enter the name and cost, choose a billing cycle (daily plans can repeat every 1 to 6 days), set the next renewal date and its status.",
    image: SCREENSHOTS.addSubscription,
    alt: "SubWatch add subscription form with category, name, cost, billing cycle and renewal date",
  },
  {
    key: "settings",
    label: "Settings",
    icon: "settings-outline",
    title: "Make it yours",
    body: "Choose the currency your totals are shown in, and switch themes, colors and text size.",
    image: SCREENSHOTS.settings,
    alt: "SubWatch settings with theme and display currency options",
  },
] as const;

export default function LandingShowcase() {
  const { width, isMobile, isDesktop } = useBreakpoint();
  const [active, setActive] = useState(0);
  const screen = SCREENS[active];
  const phoneWidth = isDesktop ? 290 : Math.min(270, width - 100);

  const tabs = SCREENS.map((s, i) => {
    const selected = i === active;
    return (
      <Pressable
        key={s.key}
        role="tab"
        aria-selected={selected}
        onPress={() => setActive(i)}
        style={(st: WebPressState) => [
          isDesktop ? styles.tabRow : styles.chip,
          selected
            ? isDesktop
              ? styles.tabRowActive
              : styles.chipActive
            : st.hovered && { backgroundColor: isDesktop ? "rgba(255,255,255,0.7)" : "#E6F1EC" },
          webTransition,
          focusRing(st.focused, L.brand),
        ]}
      >
        <View style={[styles.tabIcon, !isDesktop && styles.chipIcon, selected && { backgroundColor: isDesktop ? L.brand : "rgba(255,255,255,0.18)" }]}>
          <Ionicons name={s.icon} size={isDesktop ? 20 : 16} color={selected ? L.white : L.brand} />
        </View>
        {isDesktop ? (
          <View style={{ flex: 1, gap: 4 }}>
            <Text style={styles.tabLabel}>{s.title}</Text>
            {selected ? <Text style={styles.tabBody}>{s.body}</Text> : <Text style={styles.tabHint}>{s.label}</Text>}
          </View>
        ) : (
          <Text style={[styles.chipText, selected && { color: L.white }]}>{s.label}</Text>
        )}
      </Pressable>
    );
  });

  return (
    <View style={[styles.section, { paddingVertical: isMobile ? 64 : 96 }]}>
      <Glow color={L.glow} cx="80%" cy="55%" r="40%" opacity={0.18} />
      <Container>
        <SectionHeader
          eyebrow="Explore the app"
          title="See SubWatch in action"
          body={
            <>
              Real screens from the SubWatch app.{" "}
              <Text style={styles.highlight}>Pick one to take a closer look.</Text>
            </>
          }
        />

        <View style={{ flexDirection: isDesktop ? "row" : "column", alignItems: "center", gap: isDesktop ? 64 : 28 }}>
          {isDesktop ? (
            <View role="tablist" aria-label="App screens" style={{ flex: 1, gap: 10 }}>
              {tabs}
            </View>
          ) : (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={{ alignSelf: "stretch", flexGrow: 0 }}
              contentContainerStyle={{ gap: 8, paddingHorizontal: 2, marginHorizontal: "auto" }}
            >
              <View role="tablist" aria-label="App screens" style={{ flexDirection: "row", gap: 8 }}>
                {tabs}
              </View>
            </ScrollView>
          )}

          <View role="tabpanel" aria-label={screen.label} style={{ flex: isDesktop ? 1 : undefined, alignItems: "center", gap: 20 }}>
            <Animated.View key={screen.key} entering={FadeIn.duration(350)}>
              <PhoneFrame source={screen.image} width={phoneWidth} alt={screen.alt} />
            </Animated.View>
            {!isDesktop ? (
              <View style={{ gap: 6, maxWidth: 460 }}>
                <Text style={[styles.tabLabel, { textAlign: "center", fontSize: 20 }]}>{screen.title}</Text>
                <Text style={[styles.tabBody, { textAlign: "center" }]}>{screen.body}</Text>
              </View>
            ) : null}
          </View>
        </View>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  highlight: { fontWeight: "700", color: L.brand },
  section: { backgroundColor: L.surface, overflow: "hidden" },
  tabRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 16,
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "transparent",
  },
  tabRowActive: {
    backgroundColor: L.white,
    borderColor: L.border,
    boxShadow: "0 16px 40px -24px rgba(11, 31, 22, 0.3)",
  },
  tabIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#E6F1EC",
    alignItems: "center",
    justifyContent: "center",
  },
  tabLabel: { color: L.ink, fontSize: 17, fontWeight: "700" },
  tabBody: { color: L.muted, fontSize: 15, lineHeight: 23 },
  tabHint: { color: L.muted, fontSize: 14 },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 6,
    paddingLeft: 6,
    paddingRight: 14,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: L.border,
    backgroundColor: L.white,
  },
  chipActive: { backgroundColor: L.brand, borderColor: L.brand },
  chipIcon: { width: 28, height: 28, borderRadius: 999 },
  chipText: { color: L.ink, fontSize: 14, fontWeight: "600" },
});
