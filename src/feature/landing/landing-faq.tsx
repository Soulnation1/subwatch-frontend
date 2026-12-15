import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { focusRing, L, useBreakpoint, webTransition } from "./landing-theme";
import { Container, SectionHeader, type WebPressState } from "./landing-ui";

const FAQS = [
  {
    q: "What is SubWatch?",
    a: "SubWatch is a mobile app for tracking your recurring subscriptions. It keeps all your plans in one place and shows what they cost and when each one renews.",
  },
  {
    q: "How do I add a subscription?",
    a: "Tap “Add a subscription” on the dashboard or the + button on the Subscriptions screen. Choose a category, enter the name and cost, pick a billing cycle and set the next renewal date.",
  },
  {
    q: "Can I track multiple subscriptions?",
    a: "Yes. Add as many as you use. Each one shows its price, billing cycle and renewal countdown, and you can pause, cancel, reactivate or mark it as renewed.",
  },
  {
    q: "What's the difference between pausing and cancelling?",
    a: "Pausing keeps the time left in the current billing cycle and gives it back when you resume. Cancelling marks the plan as cancelled, and reactivating it later starts a new billing cycle today.",
  },
  {
    q: "What happens when a payment is overdue?",
    a: "Overdue plans are flagged in red, listed first on the Subscriptions screen and counted on your dashboard. Open one and tap renew once you've paid.",
  },
  {
    q: "Can I edit or delete a subscription?",
    a: "Yes. Open a subscription and use the menu to edit, pause, cancel or reactivate it, or remove it for good.",
  },
  {
    q: "How do I change my profile photo?",
    a: "Open your profile and tap the camera badge on your avatar. JPEG, PNG and WebP images up to 5MB are supported, and you can remove the photo any time.",
  },
  {
    q: "How do I get help?",
    a: "Open Profile, then Help & Support, to read common answers or email our support team.",
  },
  {
    q: "Which currencies are supported?",
    a: "Nigerian Naira (NGN), US Dollar (USD), British Pound (GBP), Euro (EUR), Canadian Dollar (CAD) and Ghanaian Cedi (GHS). Totals are converted into your display currency using current exchange rates.",
  },
  {
    q: "Can I change my preferred currency?",
    a: "Yes. Open Settings and choose a new display currency. Your dashboard totals are converted into it.",
  },
  {
    q: "Can I manage my account settings?",
    a: "Yes. You can edit your name and profile photo, change your display currency, and choose a theme, custom colors and text size. If you forget your password, you can reset it by email.",
  },
  {
    q: "How do I create an account?",
    a: "Tap Get Started, then enter your full name, email address and a password of at least 8 characters.",
  },
];

function FaqItem({ q, a, open, onToggle, index }: { q: string; a: string; open: boolean; onToggle: () => void; index: number }) {
  const answerId = `faq-answer-${index}`;
  return (
    <View style={[styles.item, open && styles.itemOpen]}>
      <View role="heading" aria-level={3}>
        <Pressable
          role="button"
          aria-expanded={open}
          aria-controls={answerId}
          onPress={onToggle}
          style={(s: WebPressState) => [styles.question, webTransition, focusRing(s.focused, L.brand)]}
        >
          <Text style={styles.qText}>{q}</Text>
          <View style={[styles.chevron, open && { backgroundColor: L.brand, transform: [{ rotate: "180deg" }] }, webTransition]}>
            <Ionicons name={open ? "remove" : "add"} size={16} color={open ? L.white : L.brand} />
          </View>
        </Pressable>
      </View>
      {open ? (
        <View nativeID={answerId} role="region">
          <Text style={styles.answer}>{a}</Text>
        </View>
      ) : null}
    </View>
  );
}

export default function LandingFaq() {
  const { isMobile } = useBreakpoint();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <View style={[styles.section, { paddingVertical: isMobile ? 64 : 96 }]}>
      <Container style={{ maxWidth: 820 }}>
        <SectionHeader eyebrow="FAQ" title="Questions, answered" />
        <View style={{ gap: 12 }}>
          {FAQS.map((f, i) => (
            <FaqItem key={f.q} index={i} q={f.q} a={f.a} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
          ))}
        </View>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { backgroundColor: L.surface },
  item: { borderRadius: 18, borderWidth: 1, borderColor: L.border, backgroundColor: L.white, overflow: "hidden" },
  itemOpen: { borderColor: "#CFE3D9", boxShadow: "0 16px 40px -28px rgba(11, 31, 22, 0.35)" },
  question: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
    paddingVertical: 18,
    paddingHorizontal: 22,
    borderRadius: 18,
  },
  qText: { flex: 1, color: L.ink, fontSize: 16.5, fontWeight: "700" },
  chevron: {
    width: 30,
    height: 30,
    borderRadius: 999,
    backgroundColor: "#E6F1EC",
    alignItems: "center",
    justifyContent: "center",
  },
  answer: { color: L.muted, fontSize: 15.5, lineHeight: 24, paddingHorizontal: 22, paddingBottom: 20, marginTop: -4 },
});
