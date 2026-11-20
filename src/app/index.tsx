import { useState } from "react";
import { Text, ScrollView, RefreshControl } from "react-native";
import { colors } from "../styles/colors";
import OnboardingFlow from "./feature/onboarding/Onboarding";

export default function Index() {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  };
  return (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1, backgroundColor: colors.background }}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <OnboardingFlow/>
    </ScrollView>
  );
}
