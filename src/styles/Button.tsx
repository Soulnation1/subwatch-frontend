import { Ionicons } from '@expo/vector-icons'
import React from 'react'
import { Pressable, StyleProp, StyleSheet, Text, ViewStyle } from 'react-native'

type ButtonProps = {
  title?: string
  Icon?: keyof typeof Ionicons.glyphMap
  style?: StyleProp<ViewStyle>
  onPress?: () => void
}

const Button = ({ title, Icon, style, onPress }: ButtonProps) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, style, pressed && styles.pressed]}
    >
      <Text style={styles.text}>{title}</Text>
      {Icon ? <Ionicons name={Icon} size={18} color="#126745" /> : null}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
  },
  pressed: {
    opacity: 0.7,
  },
  text: {
    fontSize: 18,
    fontWeight: '600',
    color: '#126745',
  },
})

export default Button