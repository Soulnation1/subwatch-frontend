import { spacing } from "@/styles/colors";
import { useColors } from "@/feature/theme/theme-store";
import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export const LAYOUT_PADDING_X = spacing.lg;
export const LAYOUT_PADDING_Y = spacing.md;

export default function AppLayout({ children }: { children: ReactNode }) {
  const { top } = useSafeAreaInsets();
  const colors = useColors();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.screen,
          paddingTop: top + LAYOUT_PADDING_Y,
          paddingHorizontal: LAYOUT_PADDING_X,
        },
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
