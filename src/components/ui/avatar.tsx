import { useColors } from "@/feature/theme/theme-store";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  name?: string | null;
  size?: number;
  uri?: string | null;
  fallback?: "icon" | "initials";
};

// First letter of the first and last word, e.g. "Ade Ogun" -> "AO".
function getInitials(name?: string | null) {
  const words = (name ?? "").trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "";
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return (words[0][0] + last).toUpperCase();
}

export default function Avatar({ name, size = 40, uri, fallback = "icon" }: Props) {
  const colors = useColors();
  const initials = fallback === "initials" ? getInitials(name) : "";

  return (
    <View
      accessibilityRole="image"
      accessibilityLabel={name ? `${name} avatar` : "Avatar"}
      style={[
        styles.circle,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: colors.primary },
      ]}
    >
      {uri ? (
        <Image source={{ uri }} style={styles.image} contentFit="cover" />
      ) : initials ? (
        <Text style={[styles.initials, { fontSize: size * 0.4, color: colors.onPrimary }]}>
          {initials}
        </Text>
      ) : (
        <Ionicons name="person" size={size * 0.5} color={colors.onPrimary} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  circle: { alignItems: "center", justifyContent: "center", overflow: "hidden" },
  image: { width: "100%", height: "100%" },
  initials: { fontWeight: "700" },
});
