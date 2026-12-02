import React from 'react'
import { View, Text, TextInput, Button } from 'react-native'

const ResetPassword = () => {

    const [newPassword, setNewPassword] = React.useState(''); 

    const handlePasswordReset = () => {
      setNewPassword('');  // Implement password reset logic here
    };
  return (
   <View>
    <Text>Reset Password</Text>
    <Text>Enter your new password below:</Text>
    <TextInput
      placeholder="New Password"
      secureTextEntry
      value={newPassword}
      onChangeText={setNewPassword}
    />
    <Button
      title="Reset Password"
      onPress={handlePasswordReset}
    />

   </View>
  )
}

export default ResetPassword