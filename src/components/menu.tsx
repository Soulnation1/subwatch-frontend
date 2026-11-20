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
  return (
    <View style={styles.container}>
      {items.map(({ label, href, icon }) => {
        const isActive = pathname === href;
        return (
          <Link key={label} href={href} asChild>
            <Pressable style={styles.item}>
              <Ionicons
                name={icon}
                size={22}
                color={isActive ? "#146746" : "#000123"}
              />
              <Text
                style={{
                  ...styles.label,
                  color: isActive ? "#146746" : "#000123",
                }}
              >
                {label}
              </Text>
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
    backgroundColor: "#fff",
  },
  item: { alignItems: "center", gap: 4, padding: 8 },
  label: { fontSize: 12 },
});
