import AppText from "@/components/ui/app-text";
import AuthLayout from "@/components/ui/auth-layout";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import {
  forgotPasswordSchema,
  type ForgotPasswordValues,
} from "@/feature/auth/schemas";
import { useColors } from "@/feature/theme/theme-store";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

const ForgotPassword = () => {
  const colors = useColors();
  const [sentTo, setSentTo] = useState<string | null>(null);
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: "onTouched",
    defaultValues: { email: "" },
  });

  const onSubmit = async ({ email }: ForgotPasswordValues) => {
    // TODO: call the reset-password API
    setSentTo(email);
  };
  const submit = () => handleSubmit(onSubmit)();

  return (
    <AuthLayout
      subHeader="Forgot password?"
      description="Enter your email and we'll send you a link to reset your password."
    >
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            icon="mail-outline"
            placeholder="Email address"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.email?.message}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            textContentType="emailAddress"
            returnKeyType="send"
            onSubmitEditing={submit}
          />
        )}
      />
      <Button
        title="Send reset link"
        variant="solid"
        color={colors.onPrimary}
        onPress={submit}
        disabled={isSubmitting}
        style={{ borderRadius: 999 }}
      />
      {sentTo && (
        <AppText variant="muted" color={colors.primary}>
          If an account exists for {sentTo}, a reset link is on its way.
        </AppText>
      )}
    </AuthLayout>
  );
};

export default ForgotPassword;
