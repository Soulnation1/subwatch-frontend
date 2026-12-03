import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, View } from 'react-native';
import AppText from './app-text';
import Button from './button';

export type HeaderPlusBackButtonProps = {
  title: string;
 icon: keyof typeof Ionicons.glyphMap;
  buttonTitle: string;
  buttonOnPress: () => void;


};

const SIDE_WIDTH = 88;

const HeaderPlusBackButton = ({ title, icon, buttonTitle, buttonOnPress }: HeaderPlusBackButtonProps) => {
  return (
    <View style={styles.header}>
      <View style={styles.side}>
        <Button style={styles.button} title={buttonTitle} icon={icon} onPress={buttonOnPress} />
      </View>
      <AppText style={styles.title}>{title}</AppText>
      {/* Same width as the button column so the title stays centred. */}
      <View style={styles.side} />
    </View>
  )
}
const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  side: { width: SIDE_WIDTH },
  button: { width: "100%" },
  title: {
    flex: 1,
    textAlign: "center",
    fontWeight: "bold",
    marginVertical: 16,
  },
})



export default HeaderPlusBackButton