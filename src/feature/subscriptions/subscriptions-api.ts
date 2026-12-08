import { api } from "@/lib/api";
import type {
  CreateSubscriptionInput,
  Subscription,
  SubscriptionDto,
  UpdateSubscriptionInput,
} from "./types";

const fromDto = (dto: SubscriptionDto): Subscription => ({
  ...dto,
  amount: Number(dto.amount),
});

export const getSubscriptions = async () =>
  (await api<SubscriptionDto[]>("/api/subscriptions")).map(fromDto);

export const getSubscription = async (id: string) =>
  fromDto(await api<SubscriptionDto>(`/api/subscriptions/${id}`));

export const createSubscription = async (input: CreateSubscriptionInput) =>
  fromDto(
    await api<SubscriptionDto>("/api/subscriptions", { method: "POST", body: input }),
  );

// PATCH responds with a message only, so callers refetch to get the new values.
export const updateSubscription = async (id: string, changes: UpdateSubscriptionInput) => {
  await api(`/api/subscriptions/${id}`, { method: "PATCH", body: changes });
};

export const deleteSubscription = async (id: string) => {
  await api(`/api/subscriptions/${id}`, { method: "DELETE" });
};

export const renewSubscription = async (id: string) =>
  fromDto(await api<SubscriptionDto>(`/api/subscriptions/${id}/renew`, { method: "POST" }));
