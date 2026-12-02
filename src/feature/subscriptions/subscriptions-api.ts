import { api } from "@/lib/api";
import type { CreateSubscriptionInput, Subscription, SubscriptionDto } from "./types";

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
