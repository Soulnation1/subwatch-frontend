import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View, useWindowDimensions } from "react-native";

import { useAccountStore } from "@/feature/onboarding/account-store";

const BRAND = "#146746";
const MINT = "#C0D7CD";
const WHITE = "#FFFFFF";
const INK = "#0F1F18";
const MUTED = "#5B6B63";

const FEATURES: { icon: keyof typeof Ionicons.glyphMap; title: string; body: string }[] = [
  { icon: "albums-outline", title: "All in one place", body: "Track every subscription, from streaming to software, in a single list." },
  { icon: "notifications-outline", title: "Never miss a renewal", body: "See what's due soon and what's overdue at a glance." },
  { icon: "checkmark-done-outline", title: "Mark as renewed", body: "One tap resets your billing cycle from the day you paid." },
  { icon: "pause-circle-outline", title: "Pause or cancel", body: "Pause the clock or cancel, and reactivate whenever you like." },
  { icon: "pie-chart-outline", title: "Spending insights", body: "Charts show monthly spend, categories and subscription status." },
  { icon: "globe-outline", title: "Multi-currency", body: "Subscriptions in different currencies, converted for you." },
];

const STEPS = [
  { title: "Add your subscriptions", body: "Name, price, billing cycle and next renewal date." },
  { title: "Stay on top of renewals", body: "Get a clear view of upcoming and overdue payments." },
  { title: "Take control", body: "Renew, pause or cancel in a couple of taps." },
];

function Cta({ label, onPress, solid }: { label: string; onPress: () => void; solid: boolean }) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        paddingVertical: 14,
        paddingHorizontal: 28,
        borderRadius: 999,
        backgroundColor: solid ? WHITE : "transparent",
        borderWidth: 1.5,
        borderColor: solid ? WHITE : MINT,
      }}
    >
      <Text style={{ color: solid ? BRAND : WHITE, fontWeight: "700", fontSize: 16 }}>{label}</Text>
    </Pressable>
  );
}

export default function LandingPage() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const wide = width >= 800;

  const go = (path: "/signup" | "/login") => {
    useAccountStore.getState().completeOnboarding();
    router.push(path);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: WHITE }} contentContainerStyle={{ flexGrow: 1 }}>
      <View style={{ backgroundColor: BRAND, paddingVertical: wide ? 96 : 56, paddingHorizontal: 24, alignItems: "center" }}>
        <View style={{ width: "100%", maxWidth: 1000, alignItems: "center", gap: 20 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <Image source={require("../../../assets/images/logo.png")} style={{ width: 40, height: 40 }} contentFit="contain" />
            <Text style={{ color: WHITE, fontSize: 22, fontWeight: "800" }}>SubWatch</Text>
          </View>
          <Text style={{ color: WHITE, fontSize: wide ? 56 : 36, fontWeight: "800", textAlign: "center", lineHeight: wide ? 64 : 42 }}>
            Every subscription.{"\n"}Under control.
          </Text>
          <Text style={{ color: MINT, fontSize: wide ? 20 : 16, textAlign: "center", maxWidth: 620 }}>
            Track renewals, spot overdue payments and understand where your money goes, all in one simple app.
          </Text>
          <View style={{ flexDirection: wide ? "row" : "column", gap: 12, marginTop: 12 }}>
            <Cta label="Get started free" solid onPress={() => go("/signup")} />
            <Cta label="I have an account" solid={false} onPress={() => go("/login")} />
          </View>
        </View>
      </View>

      <View style={{ paddingVertical: 64, paddingHorizontal: 24, alignItems: "center" }}>
        <View style={{ width: "100%", maxWidth: 1000 }}>
          <Text style={{ color: INK, fontSize: 30, fontWeight: "800", textAlign: "center", marginBottom: 32 }}>
            Everything you need
          </Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 16, justifyContent: "center" }}>
            {FEATURES.map((f) => (
              <View
                key={f.title}
                style={{
                  width: wide ? "31%" : "100%",
                  minWidth: wide ? 260 : undefined,
                  backgroundColor: "#F5F7F6",
                  borderWidth: 1,
                  borderColor: "#E1E7E3",
                  borderRadius: 16,
                  padding: 20,
                  gap: 8,
                }}
              >
                <Ionicons name={f.icon} size={28} color={BRAND} />
                <Text style={{ color: INK, fontSize: 18, fontWeight: "700" }}>{f.title}</Text>
                <Text style={{ color: MUTED, fontSize: 15, lineHeight: 22 }}>{f.body}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      <View style={{ backgroundColor: "#F7F9F8", paddingVertical: 64, paddingHorizontal: 24, alignItems: "center" }}>
        <View style={{ width: "100%", maxWidth: 1000 }}>
          <Text style={{ color: INK, fontSize: 30, fontWeight: "800", textAlign: "center", marginBottom: 32 }}>
            How it works
          </Text>
          <View style={{ flexDirection: wide ? "row" : "column", gap: 24 }}>
            {STEPS.map((s, i) => (
              <View key={s.title} style={{ flex: 1, alignItems: "center", gap: 8 }}>
                <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: BRAND, alignItems: "center", justifyContent: "center" }}>
                  <Text style={{ color: WHITE, fontWeight: "800", fontSize: 18 }}>{i + 1}</Text>
                </View>
                <Text style={{ color: INK, fontSize: 18, fontWeight: "700", textAlign: "center" }}>{s.title}</Text>
                <Text style={{ color: MUTED, fontSize: 15, textAlign: "center" }}>{s.body}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      <View style={{ paddingVertical: 64, paddingHorizontal: 24, alignItems: "center", gap: 20 }}>
        <Text style={{ color: INK, fontSize: 30, fontWeight: "800", textAlign: "center" }}>
          Ready to take control?
        </Text>
        <Pressable
          onPress={() => go("/signup")}
          style={{ backgroundColor: BRAND, paddingVertical: 14, paddingHorizontal: 32, borderRadius: 999 }}
        >
          <Text style={{ color: WHITE, fontWeight: "700", fontSize: 16 }}>Create your free account</Text>
        </Pressable>
      </View>

      <View style={{ paddingVertical: 24, alignItems: "center", borderTopWidth: 1, borderTopColor: "#E1E7E3" }}>
        <Text style={{ color: MUTED, fontSize: 13 }}>© {new Date().getFullYear()} SubWatch</Text>
      </View>
    </ScrollView>
  );
}
