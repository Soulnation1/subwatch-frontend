import HeaderPlusBackButton from '@/components/ui/header-plus-back-button'
import Tabs from '@/components/ui/tabs'
import { router } from 'expo-router'
import { StyleSheet, Text, View } from 'react-native'

const ThemeApperance = () => {
  return (
   <View>
  <HeaderPlusBackButton
    title="Theme Appearance"
    icon="arrow-back"
    buttonTitle="Back"
    buttonOnPress={() => router.back()}
  />
   <Text style={styles.chooseTheme}>Choose a theme</Text>
   <Tabs
   options={['Emerald', 'Ocean', 'Midnight']}
   value="Emerald"

   />
   </View>
  )
}


const styles = StyleSheet.create({
  chooseTheme: {
    fontSize: 16,
    fontWeight: 'bold',
    marginVertical: 16,
  },
})




export default ThemeApperance