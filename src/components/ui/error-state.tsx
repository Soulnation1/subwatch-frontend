import { useColors } from "@/feature/theme/theme-store";
import { spacing } from "@/styles/colors";
import { StyleSheet, View } from "react-native";
import AppText from "./app-text";
import Button from "./button";

type Props = { message?: string; onRetry?: () => void };

export default function ErrorState({
  message = "Something went wrong. Please try again.",
  onRetry,
}: Props) {
  const colors = useColors();

  return (
    <View style={styles.container}>
      <AppText variant="muted" style={styles.message}>
        {message}
      </AppText>
      {onRetry && (
        <Button title="Try again" variant="solid" color={colors.onPrimary} onPress={onRetry} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", gap: spacing.md, paddingVertical: spacing.xl },
  message: { textAlign: "center" },
});
