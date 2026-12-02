import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createSubscription, getSubscription, getSubscriptions } from "./subscriptions-api";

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
