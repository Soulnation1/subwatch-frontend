import { useRef, type ComponentRef, type ReactNode } from "react";
import { Platform, ScrollView, View } from "react-native";
import { useReducedMotion } from "react-native-reanimated";

import LandingFaq from "./landing-faq";
import LandingFeatures from "./landing-features";
import { LandingCta, LandingFooter } from "./landing-footer";
import LandingHero from "./landing-hero";
import LandingNav from "./landing-nav";
import LandingShowcase from "./landing-showcase";
import LandingSteps from "./landing-steps";
import { L, NAV_HEIGHT, type SectionId } from "./landing-theme";
import LandingWhy from "./landing-why";

function Anchor({ id, onMeasure, children }: { id: SectionId; onMeasure: (id: SectionId, y: number) => void; children: ReactNode }) {
  return (
    <View nativeID={id} onLayout={(e) => onMeasure(id, e.nativeEvent.layout.y)}>
      {children}
    </View>
  );
}

export default function LandingPage() {
  const reduceMotion = useReducedMotion();
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const scrollY = useRef(0);
  const mainY = useRef(0);
  const offsets = useRef<Partial<Record<SectionId, number>>>({});

  const scrollTo = (y: number) => scrollRef.current?.scrollTo({ y, animated: !reduceMotion });
  const navigate = (id: SectionId) => {
    // On web, measure at click time: onLayout doesn't re-fire when content above a section resizes.
    if (Platform.OS === "web" && typeof document !== "undefined") {
      const el = document.getElementById(id);
      if (el) {
        scrollTo(Math.max(0, scrollY.current + el.getBoundingClientRect().top - NAV_HEIGHT + 1));
        return;
      }
    }
    const y = offsets.current[id];
    if (y !== undefined) scrollTo(Math.max(0, mainY.current + y - NAV_HEIGHT + 1));
  };
  const record = (id: SectionId, y: number) => {
    offsets.current[id] = y;
  };

  return (
    <ScrollView
      ref={scrollRef}
      style={{ flex: 1, backgroundColor: L.white }}
      stickyHeaderIndices={[0]}
      scrollEventThrottle={32}
      onScroll={(e) => (scrollY.current = e.nativeEvent.contentOffset.y)}
      contentContainerStyle={{ flexGrow: 1 }}
    >
      <LandingNav onNavigate={navigate} onHome={() => scrollTo(0)} />
      <View role="main" onLayout={(e) => (mainY.current = e.nativeEvent.layout.y)}>
        <LandingHero onSeeHow={() => navigate("how-it-works")} />
        <Anchor id="features" onMeasure={record}>
          <LandingFeatures />
        </Anchor>
        <Anchor id="screens" onMeasure={record}>
          <LandingShowcase />
        </Anchor>
        <Anchor id="how-it-works" onMeasure={record}>
          <LandingSteps />
        </Anchor>
        <LandingWhy />
        <Anchor id="faq" onMeasure={record}>
          <LandingFaq />
        </Anchor>
        <LandingCta />
      </View>
      <LandingFooter onNavigate={navigate} />
    </ScrollView>
  );
}
