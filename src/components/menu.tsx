import { useColors } from "@/feature/theme/theme-store";
import { Ionicons } from "@expo/vector-icons";
import { Link, usePathname, type Href } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

type IconName = keyof typeof Ionicons.glyphMap;

const items: { label: string; href: Href; icon: IconName }[] = [
  { label: "Home", href: "/dashboard", icon: "home-outline" },
  {
    label: "Subscriptions",
    href: "/dashboard/subscriptions",
    icon: "card-outline",
  },
  {
    label: "Analytics",
    href: "/dashboard/analytics",
    icon: "stats-chart-outline",
  },
  { label: "Settings", href: "/dashboard/settings", icon: "settings-outline" },
];

export default function Menu() {
  const pathname = usePathname();
  const colors = useColors();
  return (
    <View style={[styles.container, { backgroundColor: colors.card }]}>
      {items.map(({ label, href, icon }) => {
        const isActive = pathname === href;
        const tint = isActive ? colors.primary : colors.textMuted;
        return (
          <Link key={label} href={href} asChild>
            <Pressable style={styles.item}>
              <Ionicons name={icon} size={22} color={tint} />
              <Text style={{ ...styles.label, color: tint }}>{label}</Text>
            </Pressable>
          </Link>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
  },
  item: { alignItems: "center", gap: 4, padding: 8 },
  label: { fontSize: 12 },
});
