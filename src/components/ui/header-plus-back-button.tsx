import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from 'react-native';
import Button from './button';

export type HeaderPlusBackButtonProps = {
  title: string;
 icon: keyof typeof Ionicons.glyphMap;
  buttonTitle: string;
  buttonOnPress: () => void;


};

const HeaderPlusBackButton = ({ title, icon, buttonTitle, buttonOnPress }: HeaderPlusBackButtonProps) => {
  return (
    <View>
         <View style={styles.header}>
                    <Button
                        style={{ width: "25%" }}
                        title={buttonTitle}
                        icon={icon}
                        onPress={buttonOnPress}
                      />
                      <Text style={styles.subscriptionDetailsTitle}>
                       {title}
                      </Text>
                  </View>
    </View>
  )
}
const styles = StyleSheet.create({
      header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 22,
  },
    subscriptionDetailsTitle: {
    fontSize: 14,
    fontWeight: "bold",
    marginVertical: 16,
  
  },
})



export default HeaderPlusBackButton