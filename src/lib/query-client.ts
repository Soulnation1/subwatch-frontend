import { QueryCache, QueryClient } from "@tanstack/react-query";
import { toast } from "@/components/ui/toast";
import type { DashboardData } from "@/feature/dashboard/dashboard-api";
import { ApiError } from "./api";

export const queryClient = new QueryClient({
  // Runs once per successful fetch of the dashboard.
  queryCache: new QueryCache({
    onSuccess: (data, query) => {
      if (query.queryKey[0] === "dashboard" && (data as DashboardData).ratesUnavailable) {
        toast.error("Real-time exchange rates aren't available right now.");
      }
    },
  }),
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      // Don't retry client errors (4xx) like 401/404; retry others up to twice.
      retry: (failureCount, error) =>
        !(error instanceof ApiError && error.status >= 400 && error.status < 500) &&
        failureCount < 2,
    },
    mutations: { retry: false },
  },
});
