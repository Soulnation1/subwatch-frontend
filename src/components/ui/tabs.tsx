import { colors, radius, spacing } from "@/styles/colors";
import { Pressable, StyleSheet, Text, View } from "react-native";

export type TabOption<T extends string> = { label: string; value: T };

type Palette = { accent: string; card: string; border: string; text: string; onAccent: string };

type Props<T extends string> = {
  options: TabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  palette?: Palette;
};

export default function Tabs<T extends string>({ options, value, onChange, palette }: Props<T>) {
  return (
    <View style={styles.row} accessibilityRole="tablist">
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            onPress={() => onChange(option.value)}
            style={[
              styles.tab,
              selected && styles.selectedTab,
              palette && {
                backgroundColor: selected ? palette.accent : palette.card,
                borderColor: selected ? palette.accent : palette.border,
              },
            ]}
          >
            <Text
              style={[
                styles.label,
                selected && styles.selectedLabel,
                palette && { color: selected ? palette.onAccent : palette.text },
              ]}
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: spacing.sm },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 14,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  selectedTab: { backgroundColor: colors.primary, borderColor: colors.primary },
  label: { fontSize: 15, color: colors.text },
  selectedLabel: { color: colors.onPrimary, fontWeight: "bold" },
});