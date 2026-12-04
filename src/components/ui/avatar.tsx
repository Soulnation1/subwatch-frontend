import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  name?: string | null;
  size?: number;
  uri?: string | null;
};

const PALETTE = ["#146746", "#2563EB", "#7C3AED", "#DB2777", "#EA580C", "#0891B2"];

// First letter of the first and last word, e.g. "Ade Ogun" -> "AO".
export function getInitials(name?: string | null) {
  const words = (name ?? "").trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "?";
  const first = words[0][0];
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return (first + last).toUpperCase();
}

// Same name always gets the same colour.
function colorFor(name?: string | null) {
  const text = name ?? "";
  let hash = 0;
  for (let i = 0; i < text.length; i++) hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
  return PALETTE[hash % PALETTE.length];
}

export default function Avatar({ name, size = 40, uri }: Props) {
  return (
    <View
      accessibilityRole="image"
      accessibilityLabel={name ? `${name} avatar` : "Avatar"}
      style={[
        styles.circle,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: colorFor(name) },
      ]}
    >
      {uri ? (
        <Image source={{ uri }} style={styles.image} contentFit="cover" />
      ) : (
        <Text style={[styles.initials, { fontSize: size * 0.4 }]}>{getInitials(name)}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  circle: { alignItems: "center", justifyContent: "center", overflow: "hidden" },
  image: { width: "100%", height: "100%" },
  initials: { color: "#FFFFFF", fontWeight: "700" },
});
