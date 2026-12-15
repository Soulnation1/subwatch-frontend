import { Ionicons } from "@expo/vector-icons";
import { Image, type ImageSource } from "expo-image";
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from "react-native";

// Screenshots are real captures of the app at a 390x844 phone viewport (2x).
const SCREEN_RATIO = 844 / 390;
const BODY = "#0E1512";

export const SCREENSHOTS = {
  dashboard: require("../../../assets/images/landing/dashboard.jpg") as ImageSource,
  subscriptions: require("../../../assets/images/landing/subscriptions.jpg") as ImageSource,
  analytics: require("../../../assets/images/landing/analytics.jpg") as ImageSource,
  analyticsForecast: require("../../../assets/images/landing/analytics-forecast.jpg") as ImageSource,
  addSubscription: require("../../../assets/images/landing/add-subscription.jpg") as ImageSource,
  settings: require("../../../assets/images/landing/settings.jpg") as ImageSource,
};

export default function PhoneFrame({
  source,
  width,
  alt,
  style,
}: {
  source: ImageSource;
  width: number;
  alt: string;
  style?: StyleProp<ViewStyle>;
}) {
  const bezel = Math.round(width * 0.035);
  const inner = width - bezel * 2;
  const outerRadius = width * 0.14;
  const statusHeight = Math.round(inner * 0.09);
  const glyph = Math.max(9, Math.round(inner * 0.04));

  return (
    <View
      style={[
        styles.body,
        { width, padding: bezel, borderRadius: outerRadius },
        style,
      ]}
    >
      <View style={{ borderRadius: outerRadius - bezel, overflow: "hidden", backgroundColor: "#F8FAF7" }}>
        <View
          aria-hidden
          style={[styles.status, { height: statusHeight, paddingHorizontal: inner * 0.09 }]}
        >
          <Text style={{ fontSize: glyph + 1, fontWeight: "700", color: "#14251B" }}>9:41</Text>
          <View
            style={[
              styles.island,
              { width: inner * 0.3, height: statusHeight * 0.62, left: inner * 0.35, top: statusHeight * 0.2 },
            ]}
          />
          <View style={styles.icons}>
            <Ionicons name="cellular" size={glyph} color="#14251B" />
            <Ionicons name="wifi" size={glyph} color="#14251B" />
            <Ionicons name="battery-full" size={glyph + 3} color="#14251B" />
          </View>
        </View>
        <Image
          source={source}
          accessibilityLabel={alt}
          alt={alt}
          contentFit="cover"
          transition={200}
          style={{ width: inner, height: inner * SCREEN_RATIO }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  body: {
    backgroundColor: BODY,
    borderWidth: 1,
    borderColor: "#2A3A33",
    boxShadow: "0 40px 80px -30px rgba(4, 26, 18, 0.55), 0 18px 36px -18px rgba(4, 26, 18, 0.35)",
  },
  status: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  island: { position: "absolute", borderRadius: 999, backgroundColor: BODY },
  icons: { flexDirection: "row", alignItems: "center", gap: 3 },
});
