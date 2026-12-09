import AppText from "@/components/ui/app-text";
import Avatar from "@/components/ui/avatar";
import Button from "@/components/ui/button";
import ErrorState from "@/components/ui/error-state";
import HeaderPlusBackButton from "@/components/ui/header-plus-back-button";
import Input from "@/components/ui/input";
import Loader from "@/components/ui/loader";
import Modal from "@/components/ui/modal";
import Screen from "@/components/ui/screen";
import { toast } from "@/components/ui/toast";
import { useColors } from "@/feature/theme/theme-store";
import { useProfile, useUpdateProfile } from "@/feature/profile/use-profile";
import { useProfilePicture } from "@/feature/profile/use-profile-picture";
import { ApiError } from "@/lib/api";
import { spacing } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, View } from "react-native";

const MIN_NAME_LENGTH = 3;
const MAX_NAME_LENGTH = 60;

const goBack = () => {
  if (router.canGoBack()) router.back();
  else router.replace("/dashboard/profile");
};

const validateName = (value: string) => {
  const name = value.trim();
  if (name.length < MIN_NAME_LENGTH) return `Full name must be at least ${MIN_NAME_LENGTH} characters`;
  if (name.length > MAX_NAME_LENGTH) return `Full name must be at most ${MAX_NAME_LENGTH} characters`;
  return null;
};

export default function EditProfile() {
  const colors = useColors();
  const { data: profile, isPending, isError, error, refetch } = useProfile();
  const update = useUpdateProfile();
  const { pickPicture, removePicture, busy, uploading, removing } = useProfilePicture();
  const [confirmOpen, setConfirmOpen] = useState(false);
  // null until the user types, so the field follows the loaded profile.
  const [draft, setDraft] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  const fullName = draft ?? profile?.fullName ?? "";
  const nameError = touched ? validateName(fullName) : null;
  const unchanged = fullName.trim() === profile?.fullName;

  const onSave = () => {
    setTouched(true);
    if (validateName(fullName) || update.isPending) return;
    if (unchanged) {
      goBack();
      return;
    }

    update.mutate(
      { fullName: fullName.trim() },
      {
        onSuccess: () => {
          toast.success("Profile updated");
          goBack();
        },
        onError: (e) =>
          toast.error(
            e instanceof ApiError ? e.message : "Couldn't update your profile. Please try again.",
          ),
      },
    );
  };

  return (
    <View style={{ flex: 1 }}>
    <Screen>
      <Modal
        visible={confirmOpen}
        type="confirm"
        destructive
        title="Remove profile picture?"
        message="Your picture will be removed and a default avatar will be shown instead."
        confirmLabel="Remove"
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          removePicture();
        }}
      />
      <HeaderPlusBackButton title="Edit Profile" icon="arrow-back" buttonTitle="Back" buttonOnPress={goBack} />

      {isPending ? (
        null
      ) : isError ? (
        <ErrorState message={error.message} onRetry={refetch} />
      ) : (
        <View style={styles.form}>
          <View style={styles.avatar}>
            <View>
              <Avatar name={profile.fullName} uri={profile.profilePicture} size={88} />
              {uploading && (
                <View style={styles.avatarOverlay}>
                  <ActivityIndicator color="#FFFFFF" />
                </View>
              )}
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={profile.profilePicture ? "Change profile picture" : "Add profile picture"}
                accessibilityState={{ disabled: busy }}
                disabled={busy}
                onPress={pickPicture}
                style={({ pressed }) => [
                  styles.cameraBadge,
                  { backgroundColor: colors.card, borderColor: colors.primary },
                  (pressed || busy) && styles.pressed,
                ]}
              >
                <Ionicons name="camera" size={14} color={colors.primary} />
              </Pressable>
            </View>
            {profile.profilePicture && (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Remove profile picture"
                accessibilityState={{ disabled: busy }}
                disabled={busy}
                onPress={() => setConfirmOpen(true)}
                hitSlop={8}
                style={({ pressed }) => [styles.removeLink, (pressed || busy) && styles.pressed]}
              >
                {removing && <ActivityIndicator size="small" color={colors.danger} />}
                <AppText variant="muted" color={colors.danger}>
                  {removing ? "Removing..." : "Remove profile picture"}
                </AppText>
              </Pressable>
            )}
          </View>
          <Input
            label="Full name"
            icon="person-outline"
            value={fullName}
            onChangeText={setDraft}
            onBlur={() => setTouched(true)}
            error={nameError ?? undefined}
            autoCapitalize="words"
            autoComplete="name"
            maxLength={MAX_NAME_LENGTH + 10}
            returnKeyType="done"
            onSubmitEditing={onSave}
          />
          <Input
            label="Email"
            icon="mail-outline"
            value={profile.email}
            editable={false}
            style={styles.readOnly}
          />
          <Button
            title="Save changes"
            variant="solid"
            color={colors.onPrimary}
            loading={update.isPending}
            disabled={touched && Boolean(nameError)}
            onPress={onSave}
          />
        </View>
      )}
    </Screen>
      {isPending && <Loader centered label="Loading your profile" />}
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: spacing.md },
  avatar: { alignItems: "center", gap: spacing.sm, marginBottom: spacing.sm },
  avatarOverlay: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 44,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  cameraBadge: {
    position: "absolute",
    right: 0,
    bottom: 0,
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  removeLink: { flexDirection: "row", alignItems: "center", gap: spacing.xs },
  pressed: { opacity: 0.7 },
  readOnly: { opacity: 0.6 },
});