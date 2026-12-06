import AppText from "@/components/ui/app-text";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import HeaderPlusBackButton from "@/components/ui/header-plus-back-button";
import Screen from "@/components/ui/screen";
import { toast } from "@/components/ui/toast";
import { useColors } from "@/feature/theme/theme-store";
import { spacing } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import * as Linking from "expo-linking";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

const SUPPORT_EMAIL = "support@subwatch.app";

const FAQS = [
  {
    question: "How do I add a subscription?",
    answer: "Open the Subscriptions tab and tap the add button. Enter the name, amount, billing cycle and next billing date.",
  },
  {
    question: "How do I edit or delete a subscription?",
    answer: "Tap a subscription to open its details, then use the edit or delete action.",
  },
  {
    question: "Why do my totals use a different currency?",
    answer: "Dashboard totals are converted into your display currency. You can change it any time in Settings.",
  },
  {
    question: "How do I change my profile picture?",
    answer: "Go to your profile and tap the camera badge on your avatar. JPEG, PNG and WebP images under 5MB are supported.",
  },
];

const goBack = () => {
  if (router.canGoBack()) router.back();
  else router.replace("/dashboard/profile");
};

function FaqItem({ question, answer }: (typeof FAQS)[number]) {
  const colors = useColors();
  const [open, setOpen] = useState(false);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ expanded: open }}
      onPress={() => setOpen((v) => !v)}
      style={({ pressed }) => [styles.faq, { borderBottomColor: colors.border }, pressed && styles.pressed]}
    >
      <View style={styles.faqHeader}>
        <AppText variant="title" style={styles.faqQuestion}>
          {question}
        </AppText>
        <Ionicons name={open ? "chevron-up" : "chevron-down"} size={16} color={colors.textMuted} />
      </View>
      {open && (
        <AppText variant="muted" style={styles.faqAnswer}>
          {answer}
        </AppText>
      )}
    </Pressable>
  );
}

export default function HelpSupport() {
  const colors = useColors();
  const contactSupport = async () => {
    try {
      await Linking.openURL(`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("SubWatch support")}`);
    } catch {
      toast.error(`Couldn't open your email app. Write to us at ${SUPPORT_EMAIL}.`);
    }
  };

  return (
    <Screen>
      <HeaderPlusBackButton title="Help & Support" icon="arrow-back" buttonTitle="Back" buttonOnPress={goBack} />

      <AppText variant="title">Frequently asked questions</AppText>
      <Card style={styles.faqCard}>
        {FAQS.map((item) => (
          <FaqItem key={item.question} {...item} />
        ))}
      </Card>

      <AppText variant="title" style={styles.sectionTitle}>
        Still need help?
      </AppText>
      <AppText variant="muted">Our team will get back to you by email.</AppText>
      <Button
        title="Contact support"
        icon="mail-outline"
        variant="solid"
        color={colors.onPrimary}
        onPress={contactSupport}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  faqCard: { padding: 0, overflow: "hidden" },
  faq: {
    paddingVertical: 14,
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  faqHeader: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  faqQuestion: { flex: 1, fontSize: 15 },
  faqAnswer: { lineHeight: 20 },
  sectionTitle: { marginTop: spacing.md },
  pressed: { opacity: 0.7 },
});
