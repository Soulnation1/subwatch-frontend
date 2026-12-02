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

  return (
    <Card variant="primary" style={styles.card}>
      <AppText variant="eyebrow" color={colors.onPrimary}>
        Monthly spending
      </AppText>
      <AppText
        style={[styles.amount, { fontSize }]}
        color={colors.onPrimary}
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {text}
      </AppText>
      <View>
        <AppText color={colors.onPrimary}>
          Across {count} {count === 1 ? "subscription" : "subscriptions"} · {formatMoney(yearly, currency)}/year
        </AppText>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: 12, paddingVertical: 32 },
  amount: { fontSize: 48, fontWeight: "800" },
});
