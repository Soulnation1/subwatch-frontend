import { spacing } from "@/styles/colors";
import { useColors } from "@/feature/theme/theme-store";
import type { ReactNode } from "react";
import { RefreshControl, ScrollView, StyleSheet } from "react-native";

type Props = {
  children: ReactNode;
  refreshing?: boolean;
  onRefresh?: () => void;
};

export default function Screen({ children, refreshing = false, onRefresh }: Props) {
  const colors = useColors();

  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      style={{ backgroundColor: colors.screen }}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      refreshControl={
        onRefresh ? (
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        ) : undefined
      }
    >
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    paddingBottom: spacing.lg,
    gap: spacing.md,
  },
});
