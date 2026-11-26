import AuthLayout from "@/components/ui/auth-layout";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { useColors } from "@/feature/theme/theme-store";
import { useState } from "react";

const ForgotPassword = () => {
  const colors = useColors();
  const [email, setEmail] = useState("");

  return (
    <AuthLayout
      subHeader="Forgot password?"
      description="Enter your email and we'll send you a link to reset your password."
    >
      <Input
        icon="mail-outline"
        placeholder="Email address"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
      />
      <Button
        title="Send reset link"
        variant="solid"
        color={colors.onPrimary}
        style={{ borderRadius: 999 }}
      />
    </AuthLayout>
  );
};

export default ForgotPassword;
