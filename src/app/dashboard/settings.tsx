import AppText from "@/components/ui/app-text";
import Button from "@/components/ui/button";
import ScreenHeader from "@/components/ui/screen-header";
import Select from "@/components/ui/select";
import { currencies, usePreferencesStore } from "@/feature/preferences/preferences-store";
import { themes } from "@/feature/theme/themes";
import { useColors, useThemeStore } from "@/feature/theme/theme-store";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

const handleThemeSelector = () => {
  router.replace("/dashboard/theme-appearance");
};

const handleLogout = () => {
  router.replace("/login");
};

export default function Settings() {
  const colors = useColors();
  const themeName = useThemeStore((s) => s.themeName);
  const currency = usePreferencesStore((s) => s.currency);
  const setCurrency = usePreferencesStore((s) => s.setCurrency);
  const renewalReminders = usePreferencesStore((s) => s.renewalReminders);
  const setRenewalReminders = usePreferencesStore((s) => s.setRenewalReminders);

  return (
    <View>
      <ScreenHeader title="Settings" />
      <Text style={[styles.subtitle, { color: colors.textMuted }]}>Make SubWatch yours.</Text>
      <View style={styles.themeSection}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Appearance</Text>
        <Pressable
          onPress={handleThemeSelector}
          style={({ pressed }) => [styles.themeselector, pressed && styles.themeselectorPressed]}
        >
          <View style={[styles.themeOptions, { borderColor: colors.border, backgroundColor: colors.card }]}>
            <View style={styles.themeOptionMain}>
              <View>
                <Text style={[styles.themeOptionTitle, { color: colors.text }]}>
                  Theme & appearance
                </Text>
                <Text style={[styles.themeOptionDescription, { color: colors.textMuted }]}>
                  {themes[themeName].label}. Colors and size
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={14} color={colors.textMuted} />
            </View>
          </View>
        </Pressable>
      </View>
      <View style={styles.themeSection}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Preferences</Text>
        <View style={[styles.preferencesCard, { borderColor: colors.border, backgroundColor: colors.card }]}>
          <Select
            label="Display currency"
            value={currency}
            options={currencies}
            onChange={setCurrency}
          />
          <Pressable
            accessibilityRole="checkbox"
            accessibilityState={{ checked: renewalReminders }}
            onPress={() => setRenewalReminders(!renewalReminders)}
            style={styles.reminderRow}
          >
            <AppText variant="body">Renewal reminders</AppText>
            <Ionicons
              name={renewalReminders ? "checkbox" : "square-outline"}
              size={26}
              color={renewalReminders ? colors.primary : colors.textMuted}
            />
          </Pressable>
        </View>
        <AppText variant="muted" style={styles.note}>
          Preview only: currency changes symbols without conversion. Notifications are not connected.
        </AppText>
      </View>
      <Button
        title="Log out"
        icon="log-out-outline"
        color={colors.danger}
        onPress={handleLogout}
        style={styles.logout}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  subtitle: {
    fontSize: 14,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 16,
    marginBottom: 8,
  },
  themeSection: {
    marginTop: 16,
  },
  themeOptionMain: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  themeOptions: {
    marginVertical: 8,
    borderWidth: 1,
    borderRadius: 15,
    padding: 14,
    paddingVertical: 22,
  },
  themeOptionTitle: {
    fontWeight: "bold",
  },
  themeOptionDescription: {
    fontSize: 12,
    paddingTop: 8,
  },
  preferencesCard: {
    marginVertical: 8,
    borderWidth: 1,
    borderRadius: 15,
    padding: 14,
    gap: 16,
  },
  reminderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logout: {
    marginTop: 24,
    marginBottom: 24,
  },
  note: {
    marginTop: 4,
  },
  themeselector: {
    marginVertical: 8,
  },
  themeselectorPressed: {
    opacity: 0.7,
  },
});
