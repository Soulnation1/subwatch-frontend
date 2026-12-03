import ColorPicker from "@/components/ui/color-picker";
import ColorRow from "@/components/ui/color-row";
import HeaderPlusBackButton from "@/components/ui/header-plus-back-button";
import Tabs from "@/components/ui/tabs";
import {
    COLOR_KEYS,
    textScales,
    themes,
    type ColorKey,
    type ThemeName,
} from "@/feature/theme/themes";
import { useThemePalette, useThemeStore } from "@/feature/theme/theme-store";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const themeNames = Object.keys(themes) as ThemeName[];

const COLOR_LABELS: Record<ColorKey, string> = {
  accent: "Accent & buttons",
  background: "Background",
  card: "Cards & layout",
  text: "Primary text",
  textSecondary: "Secondary text",
};

const ThemeAppearance = () => {
  const themeName = useThemeStore((s) => s.themeName);
  const textSize = useThemeStore((s) => s.textSize);
  const customColors = useThemeStore((s) => s.customColors);
  const setThemeName = useThemeStore((s) => s.setThemeName);
  const setTextSize = useThemeStore((s) => s.setTextSize);
  const setCustomColor = useThemeStore((s) => s.setCustomColor);
  const resetCustomColors = useThemeStore((s) => s.resetCustomColors);
  const theme = useThemePalette();
  const scale = textScales[textSize];
  const [editing, setEditing] = useState<ColorKey | null>(null);
  const hasCustomColors = Object.keys(customColors).length > 0;
  const handleBackButton = () => {
    router.push("/dashboard/settings");
  };

  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <HeaderPlusBackButton
        title="Theme & Appearance"
        icon="arrow-back"
        buttonTitle="Back"
        buttonOnPress={handleBackButton}
      />

      <Text style={[styles.heading, { color: theme.text, fontSize: 20 * scale }]}>
        Choose a theme
      </Text>
      <View style={styles.themeRow}>
        {themeNames.map((name) => {
          const option = themes[name];
          const selected = name === themeName;
          return (
            <Pressable
              key={name}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => setThemeName(name)}
              style={[
                styles.themeCard,
                {
                  backgroundColor: theme.card,
                  borderColor: selected ? theme.accent : theme.border,
                  borderWidth: selected ? 2 : 1,
                },
              ]}
            >
              <View style={[styles.preview, { backgroundColor: option.background }]}>
                <View style={[styles.barAccent, { backgroundColor: option.accent }]} />
                <View style={[styles.barText, { backgroundColor: option.text }]} />
              </View>
              <Text style={{ color: theme.text, fontSize: 12 * scale }}>{option.label}</Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={[styles.heading, { color: theme.text, fontSize: 20 * scale }]}>
        Customize colors
      </Text>
      <Text style={{ color: theme.textSecondary, fontSize: 12 * scale }}>
        Tap a colour to change it. Changes apply across the app.
      </Text>
      <View
        style={[styles.colorCard, { backgroundColor: theme.card, borderColor: theme.border }]}
      >
        {COLOR_KEYS.map((key, index) => (
          <ColorRow
            key={key}
            label={COLOR_LABELS[key]}
            value={theme[key]}
            showDivider={index < COLOR_KEYS.length - 1}
            onPress={() => setEditing(key)}
          />
        ))}
      </View>
      {hasCustomColors && (
        <Pressable
          accessibilityRole="button"
          onPress={resetCustomColors}
          style={({ pressed }) => [styles.resetButton, pressed && styles.pressed]}
        >
          <Text style={{ color: theme.accent, fontSize: 14 * scale, fontWeight: "600" }}>
            Reset to theme colours
          </Text>
        </Pressable>
      )}
      <ColorPicker
        visible={editing !== null}
        title={editing ? COLOR_LABELS[editing] : ""}
        value={editing ? theme[editing] : "#000000"}
        onSelect={(hex) => editing && setCustomColor(editing, hex)}
        onReset={editing ? () => setCustomColor(editing, themes[themeName][editing]) : undefined}
        onClose={() => setEditing(null)}
      />

      <Text style={[styles.heading, { color: theme.text, fontSize: 20 * scale }]}>
        Text size
      </Text>
      <Tabs
        options={[
          { label: "Compact", value: "compact" },
          { label: "Default", value: "default" },
          { label: "Large", value: "large" },
        ]}
        value={textSize}
        onChange={setTextSize}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  content: { paddingBottom: 120 },
  heading: { fontWeight: "bold", marginTop: 24, marginBottom: 12 },
  themeRow: { flexDirection: "row", gap: 10 },
  themeCard: { flex: 1, borderRadius: 14, padding: 8, gap: 8, alignItems: "center" },
  preview: { alignSelf: "stretch", borderRadius: 8, padding: 10, gap: 6, height: 52 },
  barAccent: { height: 8, width: "70%", borderRadius: 4 },
  barText: { height: 5, width: "45%", borderRadius: 3 },
  colorCard: { marginTop: 12, borderRadius: 20, borderWidth: 1, paddingHorizontal: 16 },
  resetButton: { alignSelf: "flex-start", paddingVertical: 12 },
  pressed: { opacity: 0.7 },
});

export default ThemeAppearance;
