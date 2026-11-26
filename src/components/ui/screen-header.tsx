import React from 'react'
import { Pressable, Text, View, StyleSheet } from 'react-native'
import { colors, radius } from '@/styles/colors'

export type ScreenHeaderProps = {
  title: string
  icon?: React.ReactNode
  Button?:{
    title: string
    onPress: () => void
    color?: string
    icon?: React.ReactNode
  }
}


const ScreenHeader = ({ title,icon, Button }: ScreenHeaderProps) => {
  return (
   <View style={styles.header}>
<Text style={styles.title}>{title}</Text>
{Button && (
  <Pressable
    onPress={Button.onPress}
    accessibilityRole="button"
    accessibilityLabel={Button.title}
    style={({ pressed }) => [styles.button, pressed && styles.pressed]}
  >
    <Text style={[styles.buttonLabel, { color: Button.color ?? colors.onPrimary }]}>
    {Button.icon}
     
    </Text>
  </Pressable>
)}

   </View>


  )
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
  },
  buttonLabel: { fontSize: 16, fontWeight: "600" },
  pressed: { opacity: 0.7 },
});

export default ScreenHeader