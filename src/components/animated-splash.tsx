import { Image } from "expo-image";
import { useEffect } from "react";
import { StyleSheet, Text } from "react-native";
import { useColors } from "@/feature/theme/theme-store";
import Animated, {
  FadeIn,
  FadeOut,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

type Props = {
  onFinish: () => void;
  onLayout: () => void;
};

const SPLASH_DURATION_MS = 5000;

export default function AnimatedSplash({ onFinish, onLayout }: Props) {
  const colors = useColors();
  const scale = useSharedValue(0.8);

  useEffect(() => {
    scale.value = withSpring(1);
    const timer = setTimeout(onFinish, SPLASH_DURATION_MS);
    return () => clearTimeout(timer);
  }, [onFinish, scale]);

  const logoStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View
      onLayout={onLayout}
      exiting={FadeOut.duration(400)}
      style={[
        StyleSheet.absoluteFill,
        styles.container,
        { backgroundColor: colors.primary },
      ]}
    >
      <Animated.View entering={FadeIn.duration(600)} style={logoStyle}>
        <Image
          source={require("../../assets/images/logo.svg")}
          style={{
            width: 76,
            height: 76,
            marginBottom: 16,
            marginHorizontal: "auto",
          }}
        />
        <Text style={styles.title}>Subwatch</Text>
        <Text style={styles.tagline}>Track every subscription</Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    color: "#fff",
    fontSize: 40,
    fontWeight: "700",
    textAlign: "center",
  },
  tagline: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 16,
    marginTop: 8,
    textAlign: "center",
  },
});
