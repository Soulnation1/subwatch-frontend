import { useColors, useTextScale } from "@/feature/theme/theme-store";
import { StyleSheet, Text, type TextProps } from "react-native";

type Variant = "brand" | "heading" | "title" | "body" | "muted" | "eyebrow";

type Props = TextProps & { variant?: Variant; color?: string };

const base = StyleSheet.create({
  brand: { fontSize: 32, fontWeight: "800", letterSpacing: -1 },
  heading: { fontSize: 26, fontWeight: "800", letterSpacing: -0.5 },
  title: { fontSize: 18, fontWeight: "700" },
  body: { fontSize: 16 },
  muted: { fontSize: 14 },
  eyebrow: {
    fontSize: 14,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
});

export default function AppText({
  variant = "body",
  color,
  style,
  ...rest
}: Props) {
  const colors = useColors();
  const scale = useTextScale();
  const variantColor =
    variant === "muted" || variant === "eyebrow" ? colors.textMuted : colors.text;
  const fontSize = (base[variant].fontSize ?? 16) * scale;

  return (
    <Text
      style={[base[variant], { color: variantColor, fontSize }, color ? { color } : null, style]}
      {...rest}
    />
  );
}
