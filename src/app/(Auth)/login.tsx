import AppText from "@/components/ui/app-text";
import AuthLayout from "@/components/ui/auth-layout";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { useAccountStore } from "@/feature/onboarding/account-store";
import { loginSchema, type LoginValues } from "@/feature/auth/schemas";
import { consumeReturnPath, useLogin } from "@/feature/auth/use-auth";
import { useColors } from "@/feature/theme/theme-store";
import { ApiError } from "@/lib/api";
import { spacing } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, router, type Href } from "expo-router";
import { useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { Pressable, StyleSheet, View, type TextInputInstance } from "react-native";

const Login = () => {
  const colors = useColors();
  const passwordRef = useRef<TextInputInstance>(null);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
    defaultValues: { email: "", password: "" },
  });

  const login = useLogin();

  const onLogin = (values: LoginValues) =>
    login.mutate(values, {
      onSuccess: () => {
        useAccountStore.getState().markHasAccount();
        router.replace((consumeReturnPath() ?? "/dashboard") as Href);
      },
      onError: (e) =>
        toast.error(
          e instanceof ApiError ? e.message : "Something went wrong. Please try again.",
        ),
    });
  const submit = () => {
    if (!login.isPending) handleSubmit(onLogin)();
  };

  const handleGoogle = () => {
  };

  return (
    <AuthLayout
      loading={login.isPending}
      subHeader="Welcome Back!"
      description="Sign in to continue managing your subscriptions."
      footer={
        <AppText variant="muted">
          Don&apos;t have an account?{" "}
          <Link href="/signup" style={[styles.link, { color: colors.primary }]}>
            Sign up
          </Link>
        </AppText>
      }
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
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.password?.message}
            secureTextEntry
            autoCapitalize="none"
            autoComplete="password"
            textContentType="password"
            returnKeyType="go"
            onSubmitEditing={submit}
          />
        )}
      />

      <Link href="/forgot-password" asChild>
        <Pressable style={styles.forgot} hitSlop={8}>
          <AppText variant="muted" color={colors.primary} style={styles.link}>
            Forgot password?
          </AppText>
        </Pressable>
      </Link>

      <Button
        title="Log In"
        icon="arrow-forward"
        iconPosition="right"
        variant="solid"
        color={colors.onPrimary}
        onPress={submit}
        disabled={login.isPending}
        style={styles.pill}
      />

      <View style={styles.divider}>
        <View style={[styles.line, { backgroundColor: colors.border }]} />
        <AppText variant="muted">or</AppText>
        <View style={[styles.line, { backgroundColor: colors.border }]} />
      </View>

      <Pressable
        onPress={handleGoogle}
        accessibilityRole="button"
        accessibilityLabel="Continue with Google"
        style={({ pressed }) => [
          styles.google,
          styles.pill,
          { backgroundColor: colors.card, borderColor: colors.border },
          pressed && { opacity: 0.7 },
        ]}
      >
        <Ionicons name="logo-google" size={18} color="#EA4335" />
        <AppText variant="body" style={styles.googleLabel}>
          Continue with Google
        </AppText>
      </Pressable>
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

export default Login;
