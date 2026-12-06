import AppText from "@/components/ui/app-text";
import Avatar from "@/components/ui/avatar";
import Card from "@/components/ui/card";
import ErrorState from "@/components/ui/error-state";
import Loader from "@/components/ui/loader";
import Modal from "@/components/ui/modal";
import Screen from "@/components/ui/screen";
import { toast } from "@/components/ui/toast";
import { validateProfilePicture } from "@/feature/profile/profile-api";
import { useProfile, useRemoveProfilePicture, useUploadProfilePicture } from "@/feature/profile/use-profile";
import { useColors } from "@/feature/theme/theme-store";
import { radius, spacing } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import Constants from "expo-constants";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, View } from "react-native";

const AVATAR_SIZE = 112;
const APP_VERSION = Constants.expoConfig?.version ?? "1.0.0";

type IconName = keyof typeof Ionicons.glyphMap;

function MenuRow({
  icon,
  title,
  subtitle,
  showDivider,
  onPress,
}: {
  icon: IconName;
  title: string;
  subtitle: string;
  showDivider?: boolean;
  onPress?: () => void;
}) {
  const colors = useColors();

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        showDivider && { borderBottomWidth: 1, borderBottomColor: colors.border },
        pressed && styles.pressed,
      ]}
    >
      <View style={[styles.rowIcon, { backgroundColor: `${colors.primary}1A` }]}>
        <Ionicons name={icon} size={20} color={colors.primary} />
      </View>
      <View style={styles.rowText}>
        <AppText variant="title" style={styles.rowTitle}>
          {title}
        </AppText>
        <AppText variant="muted" style={styles.rowSubtitle}>
          {subtitle}
        </AppText>
      </View>
      <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
    </Pressable>
  );
}

const errorMessage = (error: unknown) =>
  error instanceof Error ? error.message : "Something went wrong. Please try again.";

export default function Profile() {
  const colors = useColors();
  const { data: profile, isPending, isError, error, isRefetching, refetch } = useProfile();
  const upload = useUploadProfilePicture();
  const remove = useRemoveProfilePicture();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const hasPicture = Boolean(profile?.profilePicture);
  const busy = upload.isPending || remove.isPending;

  const pickPicture = async () => {
    if (busy) return;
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

      upload.mutate(asset, {
        onSuccess: () => toast.success("Profile picture updated"),
        onError: (e) => toast.error(errorMessage(e)),
      });
    } catch (e) {
      toast.error(errorMessage(e));
    }
  };

  const removePicture = () => {
    remove.mutate(undefined, {
      onSuccess: () => toast.success("Profile picture removed"),
      onError: (e) => toast.error(errorMessage(e)),
    });
  };

  const confirmRemove = () => {
    if (busy) return;
    setConfirmOpen(true);
  };

  return (
    <Screen refreshing={isRefetching} onRefresh={refetch}>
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
      {isPending ? (
        <Loader label="Loading your profile" />
      ) : isError ? (
        <ErrorState message={error.message} onRetry={refetch} />
      ) : (
        <Card variant="primary" style={styles.hero}>
          <View>
            <View style={[styles.avatarRing, { borderColor: colors.onPrimary }]}>
              <Avatar name={profile.fullName} uri={profile.profilePicture} size={AVATAR_SIZE} />
              {upload.isPending && (
                <View style={styles.avatarOverlay}>
                  <ActivityIndicator color="#FFFFFF" />
                </View>
              )}
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={hasPicture ? "Change profile picture" : "Add profile picture"}
              accessibilityState={{ disabled: busy }}
              disabled={busy}
              onPress={pickPicture}
              style={({ pressed }) => [
                styles.cameraBadge,
                { backgroundColor: colors.card, borderColor: colors.primary },
                (pressed || busy) && styles.pressed,
              ]}
            >
              <Ionicons name="camera" size={16} color={colors.primary} />
            </Pressable>
          </View>

          <View style={styles.identity}>
            <AppText variant="heading" color={colors.onPrimary} style={styles.centered}>
              {profile.fullName}
            </AppText>
            <AppText variant="muted" color={colors.onPrimary} style={[styles.centered, styles.email]}>
              {profile.email}
            </AppText>
            {hasPicture && (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Remove profile picture"
                accessibilityState={{ disabled: busy }}
                disabled={busy}
                onPress={confirmRemove}
                hitSlop={8}
                style={({ pressed }) => [styles.removeLink, (pressed || busy) && styles.pressed]}
              >
                {remove.isPending && <ActivityIndicator size="small" color={colors.onPrimary} />}
                <AppText variant="muted" color={colors.onPrimary} style={styles.underline}>
                  {remove.isPending ? "Removing..." : "Remove profile picture"}
                </AppText>
              </Pressable>
            )}
          </View>
        </Card>
      )}

      <Card style={styles.menu}>
        <MenuRow
          icon="person-outline"
          title="Edit Profile"
          subtitle="Update your name and details"
          showDivider
          onPress={() => router.push("/dashboard/edit-profile")}
        />
        <MenuRow
          icon="help-circle-outline"
          title="Help & Support"
          subtitle="Get help or contact us"
          showDivider
          onPress={() => router.push("/dashboard/help-support")}
        />
        <MenuRow
          icon="information-circle-outline"
          title="About SubWatch"
          subtitle={`App version ${APP_VERSION}`}
          onPress={() => router.push("/dashboard/about")}
        />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    alignItems: "center",
    gap: spacing.md,
    paddingVertical: spacing.xl,
  },
  avatarRing: {
    borderWidth: 3,
    borderRadius: (AVATAR_SIZE + 6) / 2,
  },
  avatarOverlay: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: AVATAR_SIZE / 2,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  removeLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  underline: { textDecorationLine: "none" },
  cameraBadge: {
    position: "absolute",
    right: 2,
    bottom: 2,
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  identity: { alignItems: "center", gap: spacing.xs },
  centered: { textAlign: "center" },
  email: { opacity: 0.85 },
  menu: { padding: 0, overflow: "hidden" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingVertical: 14,
    paddingHorizontal: spacing.md,
  },
  rowIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.md - 4,
    alignItems: "center",
    justifyContent: "center",
  },
  rowText: { flex: 1, gap: 2 },
  rowTitle: { fontSize: 16 },
  rowSubtitle: { fontSize: 12 },
  pressed: { opacity: 0.7 },
});
