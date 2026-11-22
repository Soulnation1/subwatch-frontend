import { colors, spacing } from "@/styles/colors";
import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export const LAYOUT_PADDING_X = spacing.lg;
export const LAYOUT_PADDING_Y = spacing.md;

export default function AppLayout({ children }: { children: ReactNode }) {
  const { top } = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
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
  container: { flex: 1, backgroundColor: colors.screen },
});
