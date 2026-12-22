import { LAYOUT_PADDING_X } from "@/components/ui/app-layout";
import AppText from "@/components/ui/app-text";
import Card from "@/components/ui/card";
import { useCurrencyFormatter } from "@/feature/preferences/preferences-store";
import { useColors } from "@/feature/theme/theme-store";
import { spacing } from "@/styles/colors";
import { StyleSheet, useWindowDimensions, View } from "react-native";

type Props = { amount: number; currency: string; count: number; yearly: number };

const MAX_AMOUNT_SIZE = 48;
const MIN_AMOUNT_SIZE = 24;
// Approximate glyph width of the bold amount, as a fraction of its font size.
const GLYPH_WIDTH = 0.62;
// Approximate width of the widest stat label ("Subscriptions").
const LABEL_WIDTH = 120;

export default function SummaryCard({ amount, currency, count, yearly }: Props) {
  const colors = useColors();
  const formatMoney = useCurrencyFormatter();
  const { width } = useWindowDimensions();
  const text = formatMoney(amount, currency);

  // Shrink long amounts so they stay on one line on narrow screens.
  const available = width - 2 * (LAYOUT_PADDING_X + spacing.lg);
  const fontSize = Math.max(
    MIN_AMOUNT_SIZE,
    Math.min(MAX_AMOUNT_SIZE, Math.floor(available / (text.length * GLYPH_WIDTH))),
  );

  const yearlyText = formatMoney(yearly, currency);
  // Room left for the value after the label column, inside the tile padding.
  const valueRoom = available - 24 - LABEL_WIDTH - 12;
  const valueSize = Math.max(12, Math.min(18, Math.floor(valueRoom / (yearlyText.length * 0.6))));

  return (
    <Card variant="primary" style={styles.card}>
      <AppText variant="eyebrow" color={colors.onPrimary}>
        Total active spending
      </AppText>
      <AppText
        style={[styles.amount, { fontSize }]}
        color={colors.onPrimary}
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {text}
      </AppText>
      <View style={styles.stats}>
        <View style={styles.row}>
          <AppText variant="eyebrow" color={colors.onPrimary} style={styles.dim}>
            Subscriptions
          </AppText>
          <AppText variant="title" color={colors.onPrimary}>
            {count}
          </AppText>
        </View>
        <View style={styles.row}>
          <AppText variant="eyebrow" color={colors.onPrimary} style={styles.dim}>
            Yearly projection
          </AppText>
          <AppText
            variant="title"
            color={colors.onPrimary}
            style={[styles.value, { fontSize: valueSize }]}
            numberOfLines={1}
          >
            {yearlyText}
          </AppText>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: 12, paddingVertical: 24 },
  amount: { fontSize: 48, fontWeight: "800" },
  stats: { backgroundColor: "rgba(255,255,255,0.16)", borderRadius: 16, padding: 12, gap: 8 },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 },
  value: { flexShrink: 1, textAlign: "right" },
  dim: { opacity: 0.8 },
});
