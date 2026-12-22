import React from 'react'
import { Pressable, Text, View, StyleSheet } from 'react-native'
import { radius, spacing } from '@/styles/colors'
import { useColors } from '@/feature/theme/theme-store'
import NotificationBell from './notification-bell'

export type ScreenHeaderProps = {
  title: string
  icon?: React.ReactNode
  avatar?: React.ReactNode
  Button?:{
    title: string
    onPress: () => void
    color?: string
    icon?: React.ReactNode
  }
}


const ScreenHeader = ({ title,icon, Button, avatar }: ScreenHeaderProps) => {
  const colors = useColors()
  return (
   <View style={styles.header}>
<Text style={[styles.title, { color: colors.text }]}>{title}</Text>
{Button && (
  <Pressable
    onPress={Button.onPress}
    accessibilityRole="button"
    accessibilityLabel={Button.title}
    style={({ pressed }) => [styles.button, { backgroundColor: colors.primary }, pressed && styles.pressed]}
  >
    <Text style={[styles.buttonLabel, { color: Button.color ?? colors.onPrimary }]}>
    {Button.icon}
     
    </Text>
  </Pressable>
)}
{avatar && (
  <View style={styles.actions}>
    <NotificationBell />
    {avatar}
  </View>
)}

   </View>


  )
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    // Same gap below the title on every screen (matches the dashboard).
    marginBottom: 12 + spacing.md,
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
  },
  buttonLabel: { fontSize: 16, fontWeight: "600" },
  actions: { flexDirection: "row", alignItems: "center", gap: 12 },
  pressed: { opacity: 0.7 },
});

export default ScreenHeader