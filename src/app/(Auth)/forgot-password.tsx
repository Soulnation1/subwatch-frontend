import AppText from "@/components/ui/app-text";
import AuthLayout from "@/components/ui/auth-layout";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import {
  forgotPasswordSchema,
  type ForgotPasswordValues,
} from "@/feature/auth/schemas";
import { useForgotPassword } from "@/feature/auth/use-auth";
import { useColors } from "@/feature/theme/theme-store";
import { ApiError } from "@/lib/api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

const ForgotPassword = () => {
  const colors = useColors();
  const [sentTo, setSentTo] = useState<string | null>(null);
  const forgotPassword = useForgotPassword();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: "onTouched",
    defaultValues: { email: "" },
  });

  const onSubmit = ({ email }: ForgotPasswordValues) =>
    forgotPassword.mutate(email, {
      onSuccess: () => {
        setSentTo(email);
        toast.success("Reset link sent successfully");
      },
      onError: (e) =>
        toast.error(
          e instanceof ApiError ? e.message : "Something went wrong. Please try again.",
        ),
    });
  const submit = () => {
    if (!forgotPassword.isPending) handleSubmit(onSubmit)();
  };

  return (
    <AuthLayout
      loading={forgotPassword.isPending}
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
        disabled={forgotPassword.isPending}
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
