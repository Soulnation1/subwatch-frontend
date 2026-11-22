import { colors } from "@/styles/colors";
import { StyleSheet, Text, type TextProps } from "react-native";

type Variant = "brand" | "heading" | "title" | "body" | "muted" | "eyebrow";

type Props = TextProps & { variant?: Variant; color?: string };

export default function AppText({
  variant = "body",
  color,
  style,
  ...rest
}: Props) {
  return (
    <Text style={[styles[variant], color ? { color } : null, style]} {...rest} />
  );
}

const styles = StyleSheet.create({
  brand: { fontSize: 32, fontWeight: "800", color: colors.text, letterSpacing: -1 },
  heading: { fontSize: 26, fontWeight: "800", color: colors.text, letterSpacing: -0.5 },
  title: { fontSize: 18, fontWeight: "700", color: colors.text },
  body: { fontSize: 16, color: colors.text },
  muted: { fontSize: 14, color: colors.textMuted },
  eyebrow: {
    fontSize: 14,
    color: colors.textMuted,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
});
