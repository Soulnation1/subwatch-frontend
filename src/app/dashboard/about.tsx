import AppText from "@/components/ui/app-text";
import Card from "@/components/ui/card";
import HeaderPlusBackButton from "@/components/ui/header-plus-back-button";
import Screen from "@/components/ui/screen";
import { useColors } from "@/feature/theme/theme-store";
import { spacing } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import Constants from "expo-constants";
import { router } from "expo-router";
import { StyleSheet, View } from "react-native";

const APP_VERSION = Constants.expoConfig?.version ?? "1.0.0";

const goBack = () => {
  if (router.canGoBack()) router.back();
  else router.replace("/dashboard/profile");
};

export default function About() {
  const colors = useColors();

  return (
    <Screen>
      <HeaderPlusBackButton title="About SubWatch" icon="arrow-back" buttonTitle="Back" buttonOnPress={goBack} />

      <View style={styles.hero}>
        <View style={[styles.logo, { backgroundColor: `${colors.primary}1A` }]}>
          <Ionicons name="notifications-outline" size={40} color={colors.primary} />
        </View>
        <AppText variant="heading">SubWatch</AppText>
        <AppText variant="muted">Version {APP_VERSION}</AppText>
      </View>

      <Card style={styles.card}>
        <AppText variant="body" style={styles.paragraph}>
          SubWatch helps you keep track of every recurring subscription in one place, see where your
          money goes, and never get surprised by a renewal again.
        </AppText>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: "center", gap: spacing.sm, paddingVertical: spacing.lg },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  card: { gap: spacing.sm },
  paragraph: { lineHeight: 24 },
});
