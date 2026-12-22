import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { usePreferencesStore, isCurrency } from "@/feature/preferences/preferences-store";
import { getSettings, updateSettings } from "./settings-api";

export const useSettings = () => {
  const query = useQuery({ queryKey: ["settings"], queryFn: getSettings });
  const setCurrency = usePreferencesStore((s) => s.setCurrency);
  const setRenewalReminders = usePreferencesStore((s) => s.setRenewalReminders);
  const serverCurrency = query.data?.currency;
  const serverReminders = query.data?.renewalReminders;

  // The server is the source of truth for the display currency.
  useEffect(() => {
    if (serverCurrency && isCurrency(serverCurrency)) setCurrency(serverCurrency);
  }, [serverCurrency, setCurrency]);

  // ...and for whether renewal reminders are sent.
  useEffect(() => {
    if (serverReminders !== undefined) setRenewalReminders(serverReminders);
  }, [serverReminders, setRenewalReminders]);

  return query;
};

export const useUpdateSettings = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateSettings,
    onSuccess: (settings) => {
      queryClient.setQueryData(["settings"], settings);
      // Dashboard amounts are converted server-side into the preferred currency.
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    },
  });
};
