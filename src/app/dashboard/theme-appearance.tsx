import { LAYOUT_PADDING_X } from "@/components/ui/app-layout";
import HeaderPlusBackButton from "@/components/ui/header-plus-back-button";
import Tabs from "@/components/ui/tabs";
import {
    textScales,
    themes,
    type TextSize,
    type ThemeName,
} from "@/feature/theme/themes";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const themeNames = Object.keys(themes) as ThemeName[];

const ThemeAppearance = () => {
  const [themeName, setThemeName] = useState<ThemeName>("emerald");
  const [textSize, setTextSize] = useState<TextSize>("default");
  const theme = themes[themeName];
  const scale = textScales[textSize];

   const colorRows = [
    { label: "Accent & buttons", value: theme.accent },
    { label: "Background", value: theme.background },
    { label: "Cards & layout", value: theme.card },
    { label: "Primary text", value: theme.text },
    { label: "Secondary text", value: theme.textSecondary },
  ];

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.content}
    >
      <HeaderPlusBackButton
        title="Theme & Appearance"
        icon="arrow-back"
        buttonTitle="Back"
        buttonOnPress={() => router.back()}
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
        Changes apply across the app and splash screen.
      </Text>
      <View
        style={[styles.colorCard, { backgroundColor: theme.card, borderColor: theme.border }]}
      >
        {colorRows.map((row) => (
          <View key={row.label} style={[styles.colorRow, { borderBottomColor: theme.border }]}>
            <Text style={[styles.colorLabel, { color: theme.text, fontSize: 15 * scale }]}>
              {row.label}
            </Text>
            <Text style={[styles.hex, { color: theme.textSecondary, fontSize: 11 * scale }]}>
              {row.value}
            </Text>
            <View
              style={[styles.swatch, { backgroundColor: row.value, borderColor: theme.text }]}
            />
          </View>
        ))}
      </View>

      <Text style={[styles.heading, { color: theme.text, fontSize: 20 * scale }]}>
        Text size
      </Text>
      <Tabs
        palette={theme}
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
  screen: { flex: 1, marginHorizontal: -LAYOUT_PADDING_X },
  content: { paddingHorizontal: LAYOUT_PADDING_X, paddingBottom: 120 },
  heading: { fontWeight: "bold", marginTop: 24, marginBottom: 12 },
  themeRow: { flexDirection: "row", gap: 10 },
  themeCard: { flex: 1, borderRadius: 14, padding: 8, gap: 8, alignItems: "center" },
  preview: { alignSelf: "stretch", borderRadius: 8, padding: 10, gap: 6, height: 52 },
  barAccent: { height: 8, width: "70%", borderRadius: 4 },
  barText: { height: 5, width: "45%", borderRadius: 3 },
  colorCard: { marginTop: 12, borderRadius: 20, borderWidth: 1, paddingHorizontal: 16 },
  colorRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 12,
  },
  colorLabel: { flex: 1 },
  hex: { fontFamily: "monospace" },
  swatch: { width: 30, height: 30, borderRadius: 6, borderWidth: 1 },
});

export default ThemeAppearance;
