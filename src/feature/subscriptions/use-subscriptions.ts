import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createSubscription,
  deleteSubscription,
  getSubscription,
  getSubscriptions,
  renewSubscription,
  updateSubscription,
} from "./subscriptions-api";
import type { UpdateSubscriptionInput } from "./types";

export const subscriptionKeys = {
  all: ["subscriptions"] as const,
  detail: (id: string) => ["subscriptions", id] as const,
};

export const useSubscriptions = () =>
  useQuery({ queryKey: subscriptionKeys.all, queryFn: getSubscriptions });

export const useSubscription = (id: string) =>
  useQuery({
    queryKey: subscriptionKeys.detail(id),
    queryFn: () => getSubscription(id),
    enabled: !!id,
  });

export const useUpdateSubscription = (id: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (changes: UpdateSubscriptionInput) => updateSubscription(id, changes),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.all });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    },
  });
};

export const useRenewSubscription = (id: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => renewSubscription(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.all });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    },
  });
};

export const useDeleteSubscription = (id: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => deleteSubscription(id),
    onSuccess: () => {
      // Exact match: a prefix match would refetch this (now deleted) detail and flash a 404.
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.all, exact: true });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    },
  });
};

export const useCreateSubscription = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createSubscription,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.all });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    },
  });
};
