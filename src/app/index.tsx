import OnboardingFlow from "@/feature/onboarding/Onboarding";
import { colors } from "@/styles/colors";
import { View } from "react-native";

export default function Index() {
  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <OnboardingFlow />
    </View>
  );
}
