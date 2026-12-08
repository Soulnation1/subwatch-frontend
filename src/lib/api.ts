import { toast } from "@/components/ui/toast";
import { useSessionStore } from "@/feature/auth/session-store";
import { getRestorablePath } from "./current-path";

const BASE_URL = process.env.EXPO_PUBLIC_API_URL?.replace(/\/+$/, "");

export type ApiErrorDetail = { path: (string | number)[]; message: string };

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public details?: ApiErrorDetail[],
    public code?: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

// The backend wraps every response as { success, message, data? } and
// failures as { success: false, code?, message, errors? }.
type ApiEnvelope<T> = {
  success: boolean;
  code?: string;
  message?: string;
  data?: T;
  errors?: ApiErrorDetail[];
};

export async function api<T = undefined>(
  path: string,
  options: { method?: string; body?: unknown; auth?: boolean } = {},
): Promise<T> {
  if (!BASE_URL) throw new ApiError("API URL is not configured", 0);

  const token = useSessionStore.getState().accessToken;
  const headers: Record<string, string> = {};
  const isFormData = typeof FormData !== "undefined" && options.body instanceof FormData;
  // FormData is sent as-is so fetch can set the multipart boundary itself.
  if (options.body !== undefined && !isFormData) headers["Content-Type"] = "application/json";
  if (options.auth !== false && token) headers.Authorization = `Bearer ${token}`;

  let response: Response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method: options.method ?? "GET",
      headers,
      body:
        options.body === undefined
          ? undefined
          : isFormData
            ? (options.body as FormData)
            : JSON.stringify(options.body),
    });
  } catch {
    throw new ApiError("Oops🫠,data not available at the moment.", 0);
  }

  const payload: ApiEnvelope<T> | null = await response.json().catch(() => null);

  if (!response.ok) {
    // An expired or invalid token means the session is over.
    // Only the first 401 from this token handles it; parallel failures and
    // stale responses after a new login are ignored.
    if (response.status === 401 && token && useSessionStore.getState().accessToken === token) {
      useSessionStore.getState().expireSession(getRestorablePath());
      toast.error("To continue, please log in again.");
    }

    throw new ApiError(
      payload?.message ?? "Something went wrong. Please try again.",
      response.status,
      payload?.errors,
      payload?.code,
    );
  }

  return payload?.data as T;
}
