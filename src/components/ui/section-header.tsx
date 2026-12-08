import { spacing } from "@/styles/colors";
import { useColors } from "@/feature/theme/theme-store";
import { Ionicons } from "@expo/vector-icons";
import { Link, type Href } from "expo-router";
import { StyleSheet, View } from "react-native";
import AppText from "./app-text";

type Props = { title: string; actionLabel?: string; actionHref?: Href };

export default function SectionHeader({ title, actionLabel, actionHref }: Props) {
  const colors = useColors();
  return (
    <View style={styles.row}>
      <AppText variant="title">{title}</AppText>
      {actionLabel && actionHref && (
        <Link href={actionHref} style={styles.action}>
          <AppText variant="title" color={colors.primary} style={styles.actionText}>
            {actionLabel}{" "}
          </AppText>
          <Ionicons name="arrow-forward" size={16} color={colors.primary} />
        </Link>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.md,
  },
  action: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingLeft: 10,
    marginVertical: -10,
    marginLeft: -10,
  },
  actionText: { fontSize: 16 },
});
