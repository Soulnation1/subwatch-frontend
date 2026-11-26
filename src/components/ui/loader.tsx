import { useColors } from "@/feature/theme/theme-store";
import { ActivityIndicator, StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import AppText from "./app-text";

type Props = {
  size?: "small" | "large";
  color?: string;
  label?: string;
  fullScreen?: boolean;
  style?: StyleProp<ViewStyle>;
};

export default function Loader({ size = "large", color, label, fullScreen = false, style }: Props) {
  const colors = useColors();

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={label ?? "Loading"}
      style={[
        styles.center,
        fullScreen && [styles.fullScreen, { backgroundColor: colors.screen + "D9" }],
        style,
      ]}
    >
      <ActivityIndicator size={size} color={color ?? colors.primary} />
      {label && <AppText variant="muted">{label}</AppText>}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: "center", justifyContent: "center", gap: 12 },
  fullScreen: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0, zIndex: 10 },
});
