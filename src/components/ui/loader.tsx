import { LOGO_PATHS } from "@/components/logo";
import { useColors } from "@/feature/theme/theme-store";
import { useEffect } from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";
import AppText from "./app-text";

type Props = {
  size?: "small" | "large";
  color?: string;
  label?: string;
  fullScreen?: boolean;
  // Fills the parent and centres the loader, without a backdrop or blocking touches.
  centered?: boolean;
  style?: StyleProp<ViewStyle>;
};

const SIZES = { small: 28, large: 56 };
const STEP_MS = 160;
const HALF_MS = 420;

// Each ledger line slips sideways and lights up in turn, like the mark forming its S.
function Line({ d, index, size, color }: { d: string; index: number; size: number; color: string }) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(
      index * STEP_MS,
      withRepeat(
        withSequence(
          withTiming(1, { duration: HALF_MS, easing: Easing.inOut(Easing.quad) }),
          withTiming(0, { duration: HALF_MS, easing: Easing.inOut(Easing.quad) }),
        ),
        -1,
      ),
    );
  }, [index, progress]);

  const animated = useAnimatedStyle(() => ({
    opacity: 0.3 + progress.value * 0.7,
    transform: [{ translateX: (progress.value - 0.5) * size * 0.14 * (index % 2 === 0 ? 1 : -1) }],
  }));

  return (
    <Animated.View style={[StyleSheet.absoluteFill, animated]}>
      <Svg width={size} height={size} viewBox="0 0 200 200">
        <Path fill={color} d={d} />
      </Svg>
    </Animated.View>
  );
}

export default function Loader({ size = "large", color, label, fullScreen = false, centered = false, style }: Props) {
  const colors = useColors();
  const px = SIZES[size];
  const tint = color ?? colors.primary;

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={label ?? "Loading"}
      pointerEvents={centered ? "none" : "auto"}
      style={[
        styles.center,
        centered && styles.fill,
        fullScreen && [styles.fullScreen, { backgroundColor: colors.screen + "D9" }],
        style,
      ]}
    >
      <View style={{ width: px, height: px }}>
        {LOGO_PATHS.map((d, i) => (
          <Line key={i} d={d} index={i} size={px} color={tint} />
        ))}
      </View>
      {label && <AppText variant="muted">{label}</AppText>}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: "center", justifyContent: "center", gap: 12 },
  fill: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0 },
  fullScreen: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0, zIndex: 10 },
});
