import ScreenHeader from "@/components/ui/screen-header";
import { themes } from "@/feature/theme/themes";
import { useColors, useThemeStore } from "@/feature/theme/theme-store";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

const handleThemeSelector = () => {
  router.replace("/dashboard/theme-appearance");
};

export default function Settings() {
  const colors = useColors();
  const themeName = useThemeStore((s) => s.themeName);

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
  themeselector: {
    marginVertical: 8,
  },
  themeselectorPressed: {
    opacity: 0.7,
  },
});
