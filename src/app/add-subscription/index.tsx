import AppText from "@/components/ui/app-text";
import Button from "@/components/ui/button";
import Screen from "@/components/ui/screen";
import universalStyles from "@/styles/shared";
import { useCallback, useState } from "react";
import { View } from "react-native";

export default function AddSubscription() {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  }, []);

  return (
    <Screen refreshing={refreshing} onRefresh={onRefresh}>
      <View style={{ ...universalStyles.flexX, alignItems: "center" }}>
        <Button style={{ width: "25%" }} title="Back" icon="arrow-back" />
        <AppText variant="title" style={{ marginLeft: "35px" }}>
          Add Subscription
        </AppText>
          </View>
          <View>
              
          </View>
    </Screen>
  );
}
