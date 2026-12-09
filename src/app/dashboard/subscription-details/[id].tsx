import Button from "@/components/ui/button";
import ErrorState from "@/components/ui/error-state";
import Loader from "@/components/ui/loader";
import Modal from "@/components/ui/modal";
import SubscriptionDetailsCard from "@/components/ui/subscription-details-card";
import { getSubscriptionVisual, isOverdue, subscriptionStatusColor } from "@/feature/subscriptions/helpers";
import { toast } from "@/components/ui/toast";
import {
  useDeleteSubscription,
  useRenewSubscription,
  useSubscription,
  useUpdateSubscription,
} from "@/feature/subscriptions/use-subscriptions";
import type { SubscriptionStatus } from "@/feature/subscriptions/types";
import { useColors } from "@/feature/theme/theme-store";
import { ApiError } from "@/lib/api";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { BackHandler, Pressable, StyleSheet, Text, View } from "react-native";

type StatusAction = {
  status: SubscriptionStatus;
  title: string;
  message: (name: string) => string;
  confirmLabel: string;
  toast: string;
  destructive?: boolean;
};

const STATUS_ACTIONS: Record<"pause" | "resume" | "cancel" | "reactivate", StatusAction> = {
  pause: {
    status: "PAUSED",
    title: "Pause subscription?",
    message: (name) => `${name} will be paused. Its remaining billing time is kept until you resume.`,
    confirmLabel: "Pause",
    toast: "Subscription paused",
  },
  resume: {
    status: "ACTIVE",
    title: "Resume subscription?",
    message: (name) => `${name} will become active again with the time it had left when paused.`,
    confirmLabel: "Resume",
    toast: "Subscription resumed",
  },
  cancel: {
    status: "CANCELLED",
    title: "Cancel subscription?",
    message: (name) => `${name} will be marked as cancelled. You can reactivate it later.`,
    confirmLabel: "Cancel subscription",
    toast: "Subscription cancelled",
    destructive: true,
  },
  reactivate: {
    status: "ACTIVE",
    title: "Reactivate subscription?",
    message: (name) => `${name} will become active and a new billing cycle starts today.`,
    confirmLabel: "Reactivate",
    toast: "Subscription reactivated",
  },
};

type ActionKey = keyof typeof STATUS_ACTIONS;

const SubscriptionDetails = () => {
  const { id, from } = useLocalSearchParams<{ id: string; from?: string }>();
  // Only return to in-app dashboard routes; default to the list.
  const backTo = from?.startsWith("/dashboard") ? from : "/dashboard/subscriptions";
  const goBack = () => router.replace(backTo as never);

  useEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      router.replace(backTo as never);
      return true;
    });
    return () => sub.remove();
  }, [backTo]);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<ActionKey | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: subscription, isPending, isError, error, refetch } = useSubscription(id);
  const deleteSubscription = useDeleteSubscription(id);
  const updateSubscription = useUpdateSubscription(id);
  const renewSubscription = useRenewSubscription(id);
  const statusColor = subscription ? subscriptionStatusColor(subscription) : undefined;
  const overdue = subscription ? isOverdue(subscription) : false;
  const busy =
    deleteSubscription.isPending || updateSubscription.isPending || renewSubscription.isPending;
  const colors = useColors();
  const notFound = error instanceof ApiError && error.status === 404;
  const visual = subscription
    ? getSubscriptionVisual(subscription.name, subscription.category)
    : null;

  const onActionError = (e: Error) =>
    toast.error(e instanceof ApiError ? e.message : "Something went wrong. Please try again.");

  const runStatusAction = (key: ActionKey) =>
    updateSubscription.mutate(
      { status: STATUS_ACTIONS[key].status },
      { onSuccess: () => toast.success(STATUS_ACTIONS[key].toast), onError: onActionError },
    );

  const menuItems: { label: string; icon: keyof typeof Ionicons.glyphMap; color?: string; onPress: () => void }[] = [
    {
      label: "Edit",
      icon: "create-outline",
      onPress: () => router.push({ pathname: "/edit-subscription/[id]", params: { id } }),
    },
    ...(subscription?.status === "ACTIVE"
      ? [{ label: "Pause", icon: "pause-outline" as const, onPress: () => setPendingAction("pause") }]
      : []),
    ...(subscription?.status === "PAUSED"
      ? [{ label: "Resume", icon: "play-outline" as const, onPress: () => setPendingAction("resume") }]
      : []),
    ...(subscription?.status === "CANCELLED"
      ? [{ label: "Reactivate", icon: "refresh-outline" as const, onPress: () => setPendingAction("reactivate") }]
      : [
          {
            label: "Cancel",
            icon: "close-circle-outline" as const,
            color: colors.danger,
            onPress: () => setPendingAction("cancel"),
          },
        ]),
  ];

  const pending = pendingAction ? STATUS_ACTIONS[pendingAction] : null;
  const markRenewed = () =>
    renewSubscription.mutate(undefined, {
      onSuccess: () => toast.success("Subscription renewed"),
      onError: onActionError,
    });

  const remove = () =>
    deleteSubscription.mutate(undefined, {
      onSuccess: () => {
        toast.success("Subscription removed");
        goBack();
      },
      onError: (e) =>
        toast.error(
          e instanceof ApiError ? e.message : "Something went wrong. Please try again.",
        ),
    });

  const confirmRemove = () => {
    if (deleteSubscription.isPending) return;
    setConfirmOpen(true);
  };

  return (
    <View style={{ flex: 1 }}>
    <View style={styles.detailsContainer}>
      <Modal
        visible={confirmOpen}
        type="confirm"
        destructive
        title="Remove subscription?"
        message={`${subscription?.name ?? "This subscription"} will be permanently removed. This can't be undone.`}
        confirmLabel="Remove"
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          remove();
        }}
      />
      <Modal
        visible={pending !== null}
        type="confirm"
        destructive={pending?.destructive}
        title={pending?.title ?? ""}
        message={pending?.message(subscription?.name ?? "This subscription")}
        confirmLabel={pending?.confirmLabel}
        onClose={() => setPendingAction(null)}
        onConfirm={() => {
          const key = pendingAction;
          setPendingAction(null);
          if (key) runStatusAction(key);
        }}
      />
          <View style={styles.header}>
            <Button
                style={{ width: "25%" }}
                title="Back"
                icon="arrow-back"
                onPress={goBack}
              />
              <Text style={[styles.subscriptionDetailsTitle, { color: colors.text }]}>
                Subscription Details
              </Text>
              {subscription && (
                <Pressable
                  onPress={() => setMenuOpen((open) => !open)}
                  accessibilityRole="button"
                  accessibilityLabel="More actions"
                  accessibilityState={{ expanded: menuOpen }}
                  hitSlop={8}
                  style={styles.moreButton}
                >
                  <Ionicons name="ellipsis-vertical" size={22} color={colors.text} />
                </Pressable>
              )}
          </View>
          {menuOpen && subscription && (
            <Pressable
              accessibilityLabel="Close menu"
              onPress={() => setMenuOpen(false)}
              style={styles.menuBackdrop}
            />
          )}
          {menuOpen && subscription && (
            <View
              style={[
                styles.menu,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
            >
              {menuItems.map(({ label, icon, color, onPress }) => (
                <Pressable
                  key={label}
                  accessibilityRole="button"
                  accessibilityLabel={label}
                  disabled={busy}
                  onPress={() => {
                    setMenuOpen(false);
                    onPress();
                  }}
                  style={[styles.menuItem, busy && styles.menuItemDisabled]}
                >
                  <Ionicons name={icon} size={22} color={color ?? colors.primary} />
                  <Text style={[styles.menuLabel, { color: color ?? colors.primary }]}>{label}</Text>
                </Pressable>
              ))}
            </View>
          )}
      {isPending ? (
        null
      ) : isError ? (
        <ErrorState
          message={notFound ? "Subscription not found" : error.message}
          onRetry={notFound ? undefined : refetch}
        />
      ) : (
        <>
          <View style={styles.info}>
            <View
              style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                marginBottom: 16,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: visual?.color,
              }}
            >
              <Ionicons name={visual?.icon} size={24} color="#fff" />
            </View>
            <Text style={[styles.subscriptionName, { color: colors.text }]} numberOfLines={3}>
              {subscription.name}
            </Text>
            <View style={styles.statusRow}>
              <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
              <Text style={[styles.status, { color: statusColor }]}>
                {overdue ? "overdue" : subscription.status?.toLowerCase()}
              </Text>
            </View>
          </View>
          <SubscriptionDetailsCard subscription={subscription} />
          <View style={styles.removeButtonContainer}>
            {overdue && (
              <Button
                style={{ width: "100%" }}
                variant="solid"
                title="Mark as renewed"
                icon="checkmark-circle-outline"
                color={colors.onPrimary}
                loading={renewSubscription.isPending}
                disabled={busy}
                onPress={markRenewed}
              />
            )}
            {subscription.status === "PAUSED" && (
              <Button
                style={{ width: "100%" }}
                variant="solid"
                title="Resume"
                icon="play-outline"
                color={colors.onPrimary}
                loading={updateSubscription.isPending}
                disabled={busy}
                onPress={() => setPendingAction("resume")}
              />
            )}
            {subscription.status === "CANCELLED" && (
              <Button
                style={{ width: "100%" }}
                variant="solid"
                title="Reactivate"
                icon="refresh-outline"
                color={colors.onPrimary}
                loading={updateSubscription.isPending}
                disabled={busy}
                onPress={() => setPendingAction("reactivate")}
              />
            )}
            <Button
              style={{ width: "100%" }}
              title="Remove Subscription"
              color={colors.danger}
              loading={deleteSubscription.isPending}
              onPress={confirmRemove}
            />
          </View>
        </>
      )}
    </View>
      {isPending && <Loader centered label="Loading subscription" />}
    </View>
  )
}

export default SubscriptionDetails


const styles = StyleSheet.create({
  removeButtonContainer: {
    marginTop: 24,
    gap: 12,
  },
 
  subscriptionName: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    alignSelf: "stretch",
  },
  info: {
    alignItems: "center",
    marginTop: 16,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginVertical: 8,
    marginBottom: 24,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  status: {
    fontSize: 16,
    fontWeight: "semibold",
  },
  detailsContainer: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 22,
  },
  subscriptionDetailsTitle: {
    fontSize: 14,
    fontWeight: "bold",
    marginVertical: 16,
    flex: 1,
  },
  moreButton: { padding: 4 },
  menu: {
    position: "absolute",
    top: 56,
    right: 0,
    zIndex: 10,
    elevation: 6,
    minWidth: 140,
    padding: 6,
    borderRadius: 14,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  menuBackdrop: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0, zIndex: 9, elevation: 5 },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  menuItemDisabled: { opacity: 0.5 },
  menuLabel: { fontSize: 15, fontWeight: "600" },
});