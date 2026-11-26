import { radius, spacing } from "@/styles/colors";
import { useColors } from "@/feature/theme/theme-store";
import { Pressable, StyleSheet, Text, View } from "react-native";

export type TabOption<T extends string> = { label: string; value: T };

type Props<T extends string> = {
  options: TabOption<T>[];
  value: T;
  onChange: (value: T) => void;
};

export default function Tabs<T extends string>({ options, value, onChange }: Props<T>) {
  const colors = useColors();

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
              {
                backgroundColor: selected ? colors.primary : colors.card,
                borderColor: selected ? colors.primary : colors.border,
              },
            ]}
          >
            <Text
              style={[
                styles.label,
                { color: selected ? colors.onPrimary : colors.text },
                selected && styles.selectedLabel,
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
  },
  label: { fontSize: 15 },
  selectedLabel: { fontWeight: "bold" },
});
