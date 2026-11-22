import { colors, radius, spacing } from "@/styles/colors";
import { StyleSheet, View, type ViewProps } from "react-native";

type Props = ViewProps & { variant?: "default" | "primary" };

export default function Card({ variant = "default", style, ...rest }: Props) {
  return <View style={[styles.base, styles[variant], style]} {...rest} />;
}

const styles = StyleSheet.create({
  base: { borderRadius: radius.md, padding: spacing.md },
  default: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  primary: {
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
});
