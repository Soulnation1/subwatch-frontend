import { QueryCache, QueryClient } from "@tanstack/react-query";
import { toast } from "@/components/ui/toast";
import { ApiError } from "./api";

export const queryClient = new QueryClient({
  // Runs once per query after retries are exhausted.
  queryCache: new QueryCache({
    onError: (error) => {
      if (error instanceof ApiError && error.code === "EXCHANGE_RATE_UNAVAILABLE") {
        toast.error(error.message);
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
