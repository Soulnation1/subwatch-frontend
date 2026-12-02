import { spacing } from "@/styles/colors";
import { StyleSheet, View } from "react-native";
import AppText from "./app-text";

type Props = { message?: string };

export default function EmptyState({ message = "No data available" }: Props) {
  return (
    <View style={styles.container}>
      <AppText variant="muted" style={styles.message}>
        {message}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", justifyContent: "center", paddingVertical: spacing.lg },
  message: { textAlign: "center" },
});
