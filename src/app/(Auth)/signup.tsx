import AppText from "@/components/ui/app-text";
import AuthLayout from "@/components/ui/auth-layout";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { signupSchema, type SignupValues } from "@/feature/auth/schemas";
import { useSignUp } from "@/feature/auth/use-auth";
import { useAccountStore } from "@/feature/onboarding/account-store";
import { useColors } from "@/feature/theme/theme-store";
import { ApiError } from "@/lib/api";
import { spacing } from "@/styles/colors";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, router } from "expo-router";
import { useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet, type TextInputInstance } from "react-native";

const SignUp = () => {
  const colors = useColors();
  const emailRef = useRef<TextInputInstance>(null);
  const passwordRef = useRef<TextInputInstance>(null);
  const confirmPasswordRef = useRef<TextInputInstance>(null);

  const {
    control,
    handleSubmit,
    trigger,
    getFieldState,
    formState: { errors },
  } = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  const signUp = useSignUp();

  const onSignUp = (values: SignupValues) =>
    signUp.mutate(values, {
      onSuccess: () => {
        toast.success("🤝Account successfullycreated. Welcome to SubWatch!");
        useAccountStore.getState().markHasAccount();
        router.replace("/login");
      },
      onError: (e) =>
        toast.error(
          e instanceof ApiError ? e.message : "Something went wrong. Please try again.",
        ),
    });
  const submit = () => {
    if (!signUp.isPending) handleSubmit(onSignUp)();
  };

  return (
    <AuthLayout
      loading={signUp.isPending}
      subHeader="Create Account"
      description="Start tracking your subscriptions today."
      footer={
        <AppText variant="muted">
          Already have an account?{" "}
          <Link href="/login" style={[styles.link, { color: colors.primary }]}>
            Log in
          </Link>
        </AppText>
      }
    >
      <Controller
        control={control}
        name="name"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            icon="person-outline"
            placeholder="Full name"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.name?.message}
            autoCapitalize="words"
            autoComplete="name"
            textContentType="name"
            returnKeyType="next"
            onSubmitEditing={() => emailRef.current?.focus()}
          />
        )}
      />
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            ref={emailRef}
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
            returnKeyType="next"
            onSubmitEditing={() => passwordRef.current?.focus()}
          />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            ref={passwordRef}
            icon="lock-closed-outline"
            placeholder="Password"
            value={value}
            onChangeText={(text) => {
              onChange(text);
              if (getFieldState("confirmPassword").isTouched) trigger("confirmPassword");
            }}
            onBlur={onBlur}
            error={errors.password?.message}
            secureTextEntry
            autoCapitalize="none"
            autoComplete="new-password"
            textContentType="newPassword"
            returnKeyType="next"
            onSubmitEditing={() => confirmPasswordRef.current?.focus()}
          />
        )}
      />
      <Controller
        control={control}
        name="confirmPassword"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            ref={confirmPasswordRef}
            icon="lock-closed-outline"
            placeholder="Confirm password"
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
        title="Sign Up"
        icon="arrow-forward"
        iconPosition="right"
        variant="solid"
        color={colors.onPrimary}
        onPress={submit}
        style={styles.pill}
      />
    </AuthLayout>
  );
};

const styles = StyleSheet.create({
  link: { fontWeight: "700" },
  forgot: { alignSelf: "flex-end", marginTop: -spacing.xs },
  pill: { borderRadius: 999 },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  line: { flex: 1, height: StyleSheet.hairlineWidth },
  google: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    paddingVertical: spacing.md,
    borderWidth: 1,
  },
  googleLabel: { fontWeight: "600" },
});

export default SignUp;
