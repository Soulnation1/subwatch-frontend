import AppText from "@/components/ui/app-text";
import Button from "@/components/ui/button";
import ScreenHeader from "@/components/ui/screen-header";
import Select from "@/components/ui/select";
import { toast } from "@/components/ui/toast";
import { logout } from "@/feature/auth/use-auth";
import { currencies, usePreferencesStore, type Currency } from "@/feature/preferences/preferences-store";
import { useUpdateSettings } from "@/feature/settings/use-settings";
import { useProfile } from "@/feature/profile/use-profile";
import { themes } from "@/feature/theme/themes";
import { useColors, useThemeStore } from "@/feature/theme/theme-store";
import { ApiError } from "@/lib/api";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Avatar from "@/components/ui/avatar";


const WARNING_COLOR = "#EAB308";

const handleThemeSelector = () => {
  router.replace("/dashboard/theme-appearance");
};

const handleLogout = () => {
  logout();
  router.replace("/login");
};

export default function Settings() {
  const colors = useColors();
  const themeName = useThemeStore((s) => s.themeName);
  const currency = usePreferencesStore((s) => s.currency);
  const setCurrency = usePreferencesStore((s) => s.setCurrency);
  const renewalReminders = usePreferencesStore((s) => s.renewalReminders);
  const setRenewalReminders = usePreferencesStore((s) => s.setRenewalReminders);
  const updateSettings = useUpdateSettings();
  const { data } = useProfile();

  const handleCurrencyChange = (next: Currency) => {
    const previous = currency;
    setCurrency(next);
    updateSettings.mutate(
      { currency: next },
      {
        onError: (e) => {
          setCurrency(previous);
          toast.error(
            e instanceof ApiError ? e.message : "Couldn't update your currency. Please try again.",
          );
        },
        onSuccess: () => {
          toast.success("Currency updated successfully.");
        }
      },
    );
  };

  const handleRemindersToggle = () => {
    const previous = renewalReminders;
    setRenewalReminders(!previous);
    updateSettings.mutate(
      { renewalReminders: !previous },
      {
        onError: (e) => {
          setRenewalReminders(previous);
          toast.error(
            e instanceof ApiError ? e.message : "Couldn't update your reminders. Please try again.",
          );
        },
      },
    );
  };

  return (
    <View>
      <ScreenHeader title="Settings"
      avatar={
                 <Pressable
                   onPress={() => router.push("/dashboard/profile")}
                   accessibilityRole="button"
                   accessibilityLabel="Go to profile"
                 >
                   <Avatar name={data?.fullName} uri={data?.profilePicture} size={40} fallback="initials" />
                 </Pressable>
               }
      />
     
      <View>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Appearance</Text>
        <Pressable
          onPress={handleThemeSelector}
          style={({ pressed }) => [styles.themeselector, pressed && styles.themeselectorPressed]}
        >
          <View style={[styles.themeOptions, { borderColor: colors.border, backgroundColor: colors.card }]}>
            <View style={styles.themeOptionMain}>
              <View style={styles.themeTextPlusIcon}>
                <Ionicons name="color-palette-outline" size={18} color={colors.text} />
                <View style={styles.themeText}>
                  <Text style={[styles.themeOptionTitle, { color: colors.text }]}>
                  Theme & appearance
                </Text>
                <Text style={[styles.themeOptionDescription, { color: colors.textMuted }]}>
                  {themes[themeName].label}. Colors and size
                </Text>
                </View>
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
            onChange={handleCurrencyChange}
          />
          <Pressable
            accessibilityRole="checkbox"
            accessibilityState={{ checked: renewalReminders }}
            onPress={handleRemindersToggle}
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
        <View style={[styles.note, { borderColor: WARNING_COLOR }]}>
          <Ionicons name="warning-outline" size={20} color={WARNING_COLOR} />
          <AppText variant="muted" style={styles.noteText}>
            Your dashboard totals are converted into this currency.
          </AppText>
        </View>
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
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
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 4,
    padding: 12,
    borderWidth: 1,
    borderRadius: 12,
  },
  noteText: {
    flex: 1,
  },
  themeselector: {
    marginVertical: 8,
  },
  themeselectorPressed: {
    opacity: 0.7,
  },
  themeText: {
   display: "flex",
   alignItems: "center",
  },
  themeTextPlusIcon: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
});
