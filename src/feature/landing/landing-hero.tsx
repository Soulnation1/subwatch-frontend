import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { StyleSheet, Text, View } from "react-native";

import { L, useBreakpoint } from "./landing-theme";
import { Container, CtaButton, CtaLink, Eyebrow, Glow, Heading } from "./landing-ui";
import PhoneFrame, { SCREENSHOTS } from "./phone-frame";

const FACTS = ["6 display currencies", "5 billing cycles", "Light and dark themes"];

export default function LandingHero({ onSeeHow }: { onSeeHow: () => void }) {
  const { width, isMobile, isDesktop } = useBreakpoint();
  const phoneWidth = isDesktop ? 300 : Math.min(280, width - 100);

  return (
    <View style={[styles.hero, { paddingTop: isMobile ? 48 : 80, paddingBottom: isMobile ? 56 : 96 }]}>
      <Glow color={L.glow} cx="78%" cy="40%" r="45%" opacity={0.28} />
      <Glow color={L.bright} cx="10%" cy="0%" r="40%" opacity={0.3} />

      <Container
        style={{
          flexDirection: isDesktop ? "row" : "column",
          alignItems: "center",
          gap: isDesktop ? 48 : 56,
        }}
      >
        <Animated.View
          entering={FadeInDown.duration(600)}
          style={{ flex: isDesktop ? 1.2 : undefined, alignItems: isDesktop ? "flex-start" : "center", gap: 22 }}
        >
          <View style={{ alignSelf: isDesktop ? "flex-start" : "center" }}>
            <Eyebrow label="Subscription tracker for your phone" dark />
          </View>
          <Heading
            level={1}
            style={[
              styles.h1,
              {
                fontSize: isMobile ? 40 : isDesktop ? 56 : 54,
                lineHeight: isMobile ? 46 : isDesktop ? 62 : 60,
                textAlign: isDesktop ? "left" : "center",
              },
            ]}
          >
            Every subscription.{"\n"}
            <Text style={{ color: L.glow }}>Under control.</Text>
          </Heading>
          <Text style={[styles.lead, { textAlign: isDesktop ? "left" : "center", fontSize: isMobile ? 17 : 19 }]}>
            Track your subscriptions, monitor recurring expenses and stay ahead of upcoming payments, all from one
            simple dashboard in the SubWatch app.
          </Text>
          <View style={{ flexDirection: isMobile ? "column" : "row", gap: 12, alignSelf: isMobile ? "stretch" : undefined }}>
            <CtaLink href="/signup" label="Get Started" variant="light" icon="arrow-forward" />
            <CtaButton label="See How It Works" variant="ghostDark" onPress={onSeeHow} />
          </View>
          <View style={[styles.facts, { justifyContent: isDesktop ? "flex-start" : "center" }]}>
            {FACTS.map((f) => (
              <View key={f} style={styles.fact}>
                <Ionicons name="checkmark-circle" size={18} color={L.glow} />
                <Text style={styles.factText}>{f}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        <Animated.View
          entering={FadeInUp.duration(700).delay(150)}
          style={{ flex: isDesktop ? 1 : undefined, alignItems: "center", justifyContent: "center" }}
        >
          <View style={{ paddingLeft: isMobile ? 0 : phoneWidth * 0.42 }}>
            {!isMobile ? (
              <PhoneFrame
                source={SCREENSHOTS.analytics}
                width={phoneWidth * 0.86}
                alt="SubWatch analytics screen with total monthly cost and category share chart"
                style={[styles.backPhone, { top: phoneWidth * 0.22 }]}
              />
            ) : null}
            <PhoneFrame
              source={SCREENSHOTS.dashboard}
              width={phoneWidth}
              alt="SubWatch home dashboard showing monthly spending, active plans, next payment and upcoming renewals"
            />
          </View>
        </Animated.View>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { backgroundColor: L.deeper, overflow: "hidden" },
  h1: { color: L.white, fontWeight: "800", letterSpacing: -1.2 },
  lead: { color: L.onDarkMuted, lineHeight: 29, maxWidth: 560 },
  facts: { flexDirection: "row", flexWrap: "wrap", columnGap: 20, rowGap: 10, marginTop: 4 },
  fact: { flexDirection: "row", alignItems: "center", gap: 6 },
  factText: { color: "#DDE9E3", fontSize: 14, fontWeight: "600" },
  backPhone: { position: "absolute", left: 0, opacity: 0.92, transform: [{ rotate: "-7deg" }] },
});
