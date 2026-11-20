import Button from '@/styles/Button';
import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

const OnboardingFlow = () => {
  return (
    <View style={styles.container}>
       <Image
                source={require("../../../../assets/images/logo.svg")}
                style={{
                  width: 76,
                  height: 76,
                  marginBottom: 16,
                  marginHorizontal: "auto",
                }}
              />
        <Text style={styles.title}>SubWatch</Text>
        <Text style={styles.description}>Every subscription.</Text>
        <Text style={styles.description}>Under Control.</Text>
        <Button title="Get Started" Icon="arrow-forward" style={styles.button} />
        </View>
  )
}







export default OnboardingFlow






const styles = StyleSheet.create({
  button: {
    marginTop: 40,
    backgroundColor: '#ffffff',
  },
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    backgroundColor: '#126745'
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginTop: 20,
  },

  description: {
    fontSize: 20,
    color: '#C0D7CD',
    textAlign: 'center',
    marginTop: 10,
  }



});