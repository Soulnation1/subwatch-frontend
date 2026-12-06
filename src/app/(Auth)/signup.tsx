import AppText from "@/components/ui/app-text";
import Avatar from "@/components/ui/avatar";
import AuthLayout from "@/components/ui/auth-layout";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { signupSchema, type SignupValues } from "@/feature/auth/schemas";
import { useSignUp } from "@/feature/auth/use-auth";
import { useAccountStore } from "@/feature/onboarding/account-store";
import { validateProfilePicture } from "@/feature/profile/profile-api";
import { useColors } from "@/feature/theme/theme-store";
import { ApiError } from "@/lib/api";
import { spacing } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import * as ImagePicker from "expo-image-picker";
import { Link, router } from "expo-router";
import { useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Pressable, StyleSheet, type TextInputInstance, View } from "react-native";

const AVATAR_SIZE = 96;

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
  const [picture, setPicture] = useState<ImagePicker.ImagePickerAsset | null>(null);

  const pickPicture = async () => {
    if (signUp.isPending) return;
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });
      if (result.canceled || !result.assets?.[0]) return;

      const asset = result.assets[0];
      const invalid = validateProfilePicture(asset);
      if (invalid) {
        toast.error(invalid);
        return;
      }
      setPicture(asset);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    }
  };

  const onSignUp = (values: SignupValues) =>
    signUp.mutate(
      { values, picture },
      {
        onSuccess: (result) => {
          toast.success("🤝Account successfully created.");
          if (result.pictureFailed) {
            toast.error(
              "Account created, but we couldn't upload your picture. You can add it from your profile.",
            );
          }
          useAccountStore.getState().markHasAccount();
          router.replace("/login");
        },
        onError: (e) =>
          toast.error(
            e instanceof ApiError ? e.message : "Something went wrong. Please try again.",
          ),
      },
    );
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
      <View style={styles.picker}>
        <View>
          <Avatar name="" uri={picture?.uri} size={AVATAR_SIZE} />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={picture ? "Change profile photo" : "Add profile photo"}
            accessibilityState={{ disabled: signUp.isPending }}
            disabled={signUp.isPending}
            onPress={pickPicture}
            style={({ pressed }) => [
              styles.cameraBadge,
              { backgroundColor: colors.card, borderColor: colors.primary },
              pressed && styles.pressed,
            ]}
          >
            <Ionicons name="camera" size={16} color={colors.primary} />
          </Pressable>
        </View>
        <AppText variant="muted">Add a profile photo (optional)</AppText>
        {picture && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Remove profile photo"
            disabled={signUp.isPending}
            onPress={() => setPicture(null)}
            hitSlop={8}
          >
            <AppText variant="muted" style={[styles.link, { color: colors.primary }]}>
              Remove
            </AppText>
          </Pressable>
        )}
      </View>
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
  picker: { alignItems: "center", gap: spacing.xs },
  cameraBadge: {
    position: "absolute",
    right: 0,
    bottom: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: { opacity: 0.7 },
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
