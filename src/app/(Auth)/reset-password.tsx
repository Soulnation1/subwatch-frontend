import AuthLayout from "@/components/ui/auth-layout";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import {
  resetPasswordSchema,
  type ResetPasswordValues,
} from "@/feature/auth/schemas";
import { useResetPassword } from "@/feature/auth/use-auth";
import { useColors } from "@/feature/theme/theme-store";
import { ApiError } from "@/lib/api";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, router, useLocalSearchParams } from "expo-router";
import { useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import type { TextInputInstance } from "react-native";

const ResetPassword = () => {
  const colors = useColors();
  const { token } = useLocalSearchParams<{ token?: string }>();
  const confirmRef = useRef<TextInputInstance>(null);
  const resetPassword = useResetPassword();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    mode: "onTouched",
    defaultValues: { newPassword: "", confirmPassword: "" },
  });

  const onSubmit = ({ newPassword }: ResetPasswordValues) => {
    if (!token) return;
    resetPassword.mutate(
      { token, newPassword },
      {
        onSuccess: () => {
          toast.success("Password reset. Log in with your new password.");
          router.replace("/login");
        },
        onError: (e) =>
          toast.error(
            e instanceof ApiError ? e.message : "Something went wrong. Please try again.",
          ),
      },
    );
  };
  const submit = () => {
    if (!resetPassword.isPending) handleSubmit(onSubmit)();
  };

  if (!token) {
    return (
      <AuthLayout
        subHeader="Invalid reset link"
        description="This password reset link is missing or incomplete. Request a new one to continue."
      >
        <Link href="/forgot-password" replace asChild>
          <Button
            title="Request a new link"
            variant="solid"
            color={colors.onPrimary}
            style={{ borderRadius: 999 }}
          />
        </Link>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      loading={resetPassword.isPending}
      subHeader="Reset password"
      description="Choose a new password for your account."
    >
      <Controller
        control={control}
        name="newPassword"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            icon="lock-closed-outline"
            placeholder="New password"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.newPassword?.message}
            secureTextEntry
            autoCapitalize="none"
            autoComplete="new-password"
            textContentType="newPassword"
            returnKeyType="next"
            onSubmitEditing={() => confirmRef.current?.focus()}
          />
        )}
      />
      <Controller
        control={control}
        name="confirmPassword"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            ref={confirmRef}
            icon="lock-closed-outline"
            placeholder="Confirm new password"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.confirmPassword?.message}
            secureTextEntry
            autoCapitalize="none"
            autoComplete="new-password"
            textContentType="newPassword"
            returnKeyType="go"
            onSubmitEditing={submit}
          />
        )}
      />
      <Button
        title="Reset password"
        variant="solid"
        color={colors.onPrimary}
        onPress={submit}
        disabled={resetPassword.isPending}
        style={{ borderRadius: 999 }}
      />
    </AuthLayout>
  );
};

export default ResetPassword;
