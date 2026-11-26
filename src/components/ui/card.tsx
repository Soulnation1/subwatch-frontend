import { radius, spacing } from "@/styles/colors";
import { useColors } from "@/feature/theme/theme-store";
import { StyleSheet, View, type ViewProps } from "react-native";

type Props = ViewProps & { variant?: "default" | "primary" };

export default function Card({ variant = "default", style, ...rest }: Props) {
  const colors = useColors();
  const themed =
    variant === "primary"
      ? { backgroundColor: colors.primary }
      : { backgroundColor: colors.card, borderColor: colors.border };

  return <View style={[styles.base, styles[variant], themed, style]} {...rest} />;
}

const styles = StyleSheet.create({
  base: { borderRadius: radius.md, padding: spacing.md },
  default: { borderWidth: 1 },
  primary: {
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
});
