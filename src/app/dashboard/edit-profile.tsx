import Avatar from "@/components/ui/avatar";
import Button from "@/components/ui/button";
import ErrorState from "@/components/ui/error-state";
import HeaderPlusBackButton from "@/components/ui/header-plus-back-button";
import Input from "@/components/ui/input";
import Loader from "@/components/ui/loader";
import Screen from "@/components/ui/screen";
import { toast } from "@/components/ui/toast";
import { useColors } from "@/feature/theme/theme-store";
import { useProfile, useUpdateProfile } from "@/feature/profile/use-profile";
import { ApiError } from "@/lib/api";
import { spacing } from "@/styles/colors";
import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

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
    <Screen>
      <HeaderPlusBackButton title="Edit Profile" icon="arrow-back" buttonTitle="Back" buttonOnPress={goBack} />

      {isPending ? (
        <Loader label="Loading your profile" />
      ) : isError ? (
        <ErrorState message={error.message} onRetry={refetch} />
      ) : (
        <View style={styles.form}>
          <View style={styles.avatar}>
            <Avatar name={profile.fullName} uri={profile.profilePicture} size={88} />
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
  );
}

const styles = StyleSheet.create({
  form: { gap: spacing.md },
  avatar: { alignItems: "center", marginBottom: spacing.sm },
  readOnly: { opacity: 0.6 },
});
