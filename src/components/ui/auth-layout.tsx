import { spacing } from "@/styles/colors";
import Logo from "@/components/logo";
import { useColors } from "@/feature/theme/theme-store";
import type { ReactNode } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import AppText from "./app-text";
import Loader from "./loader";

export type AuthLayoutProps = {
  subHeader: string;
  children: ReactNode;
  description?: string;
  footer?: ReactNode;
  loading?: boolean;
};

const AuthLayout = ({ subHeader, children, description, footer, loading = false }: AuthLayoutProps) => {
  const colors = useColors();
  const { top, bottom } = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: colors.screen }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View pointerEvents="none" style={styles.blobLayer}>
        <View style={[styles.blob, styles.blobTop, { backgroundColor: colors.primary }]} />
        <View style={[styles.blob, styles.blobBottom, { backgroundColor: colors.primary }]} />
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          styles.content,
          { paddingTop: top + spacing.xl, paddingBottom: bottom + spacing.lg },
        ]}
      >
        <View style={styles.brandRow}>
          <Logo size={36} />
          <AppText variant="brand" color={colors.primary}>
            subwatch.
          </AppText>
        </View>
        <AppText variant="heading" style={styles.heading}>
          {subHeader}
        </AppText>
        {description && (
          <AppText variant="body" color={colors.textMuted} style={styles.description}>
            {description}
          </AppText>
        )}

        <View style={styles.body}>{children}</View>

        {footer && <View style={styles.footer}>{footer}</View>}
      </ScrollView>
      {loading && <Loader fullScreen />}
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  // Clips the decorative circles so they can't widen the screen.
  blobLayer: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0, overflow: "hidden" },
  content: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
  },
  brandRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm, marginBottom: spacing.xl },
  heading: { fontSize: 32, marginBottom: spacing.sm },
  description: { lineHeight: 22 },
  body: { marginTop: spacing.lg, gap: spacing.md },
  footer: {
    marginTop: "auto",
    paddingTop: spacing.lg,
    alignItems: "center",
  },
  blob: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    opacity: 0.08,
  },
  blobTop: { top: -90, right: -90 },
  blobBottom: { bottom: -110, left: -110 },
});

export default AuthLayout;
