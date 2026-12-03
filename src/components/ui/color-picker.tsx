import { getContrastColor, isValidHex, normalizeHex } from "@/feature/theme/color-utils";
import { useColors } from "@/feature/theme/theme-store";
import { radius, spacing } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal as RNModal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import AppText from "./app-text";
import Button from "./button";
import Input from "./input";

type Props = {
  visible: boolean;
  title: string;
  value: string;
  onSelect: (hex: string) => void;
  onClose: () => void;
  onReset?: () => void;
};

export const PRESET_COLORS = [
  "#dc2626", "#ea580c", "#f59e0b", "#eab308", "#84cc16", "#16a34a",
  "#0d9488", "#06b6d4", "#0ea5e9", "#1467a3", "#2563eb", "#4f46e5",
  "#7c3aed", "#a855f7", "#c026d3", "#db2777", "#e11d48", "#9a3412",
  "#101a20", "#374151", "#6b7280", "#d1d5db", "#f3f4f6", "#ffffff",
];

const COLUMNS = 6;
const GAP = spacing.sm;
const CARD_MAX_WIDTH = 380;
const CARD_PADDING = spacing.md;
const BACKDROP_PADDING = spacing.md;
const CARD_BORDER = 1;
const INVALID_HEX_MESSAGE = "Enter a valid hex colour, e.g. #1467a3";

export default function ColorPicker({ visible, title, value, onSelect, onClose, onReset }: Props) {
  const colors = useColors();
  const { width } = useWindowDimensions();
  const [draft, setDraft] = useState(value);
  const [preview, setPreview] = useState(normalizeHex(value) ?? value);

  useEffect(() => {
    if (visible) {
      setDraft(value);
      setPreview(normalizeHex(value) ?? value);
    }
    // Only re-initialise when the picker opens, not while the parent value changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  const cardWidth = Math.min(CARD_MAX_WIDTH, width - BACKDROP_PADDING * 2);
  const innerWidth = cardWidth - (CARD_PADDING + CARD_BORDER) * 2;
  const swatchSize = Math.floor((innerWidth - GAP * (COLUMNS - 1)) / COLUMNS);

  const normalized = normalizeHex(draft);
  const valid = isValidHex(draft);

  const changeDraft = (text: string) => {
    setDraft(text);
    const hex = normalizeHex(text);
    if (hex) setPreview(hex);
  };

  const apply = () => {
    if (!normalized) return;
    onSelect(normalized);
    onClose();
  };

  const reset = () => {
    onReset?.();
    onClose();
  };

  return (
    <RNModal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel="Dismiss">
          <Pressable
            onPress={() => {}}
            style={[
              styles.card,
              { backgroundColor: colors.card, borderColor: colors.border, maxWidth: CARD_MAX_WIDTH },
            ]}
          >
            <ScrollView
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.content}
            >
              <AppText variant="title">{title}</AppText>

              <View style={[styles.preview, { backgroundColor: preview, borderColor: colors.border }]}>
                <AppText
                  color={getContrastColor(preview)}
                  style={styles.previewHex}
                >
                  {preview}
                </AppText>
              </View>

              <View style={styles.grid}>
                {PRESET_COLORS.map((hex) => {
                  const selected = normalized === hex;
                  return (
                    <Pressable
                      key={hex}
                      onPress={() => changeDraft(hex)}
                      accessibilityRole="button"
                      accessibilityLabel={hex}
                      accessibilityState={{ selected }}
                      style={({ pressed }) => [
                        styles.swatch,
                        {
                          width: swatchSize,
                          height: swatchSize,
                          backgroundColor: hex,
                          borderColor: selected ? colors.text : colors.border,
                          borderWidth: selected ? 2 : 1,
                        },
                        pressed && styles.pressed,
                      ]}
                    >
                      {selected && <Ionicons name="checkmark" size={20} color={getContrastColor(hex)} />}
                    </Pressable>
                  );
                })}
              </View>

              <Input
                label="Hex colour"
                value={draft}
                onChangeText={changeDraft}
                placeholder="#1467a3"
                autoCapitalize="none"
                autoCorrect={false}
                maxLength={7}
                error={valid ? undefined : INVALID_HEX_MESSAGE}
                onSubmitEditing={apply}
                returnKeyType="done"
              />

              <View style={styles.actions}>
                <Button title="Cancel" onPress={onClose} color={colors.text} style={styles.action} />
                <Button
                  title="Apply"
                  variant="solid"
                  color={colors.onPrimary}
                  onPress={apply}
                  disabled={!valid}
                  style={styles.action}
                />
              </View>

              {onReset && (
                <Pressable
                  onPress={reset}
                  accessibilityRole="button"
                  accessibilityLabel="Reset"
                  hitSlop={8}
                  style={({ pressed }) => [styles.reset, pressed && styles.pressed]}
                >
                  <AppText variant="muted" color={colors.textMuted}>
                    Reset
                  </AppText>
                </Pressable>
              )}
            </ScrollView>
          </Pressable>
        </Pressable>
      </KeyboardAvoidingView>
    </RNModal>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    alignItems: "center",
    justifyContent: "center",
    padding: BACKDROP_PADDING,
  },
  card: {
    width: "100%",
    maxHeight: "100%",
    borderRadius: radius.lg,
    borderWidth: CARD_BORDER,
    padding: CARD_PADDING,
  },
  content: { gap: spacing.md },
  preview: {
    height: 72,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  previewHex: { fontFamily: "monospace", fontWeight: "700" },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: GAP },
  swatch: {
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: { opacity: 0.7 },
  actions: { flexDirection: "row", gap: spacing.sm },
  action: { flex: 1 },
  reset: { alignSelf: "center", paddingVertical: spacing.xs },
});
