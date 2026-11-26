const BASE_URL = process.env.EXPO_PUBLIC_API_URL;

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public code?: string,
    public details?: { instancePath?: string; message?: string }[],
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function api<T>(
  path: string,
  options: { method?: string; body?: unknown } = {},
): Promise<T> {
  if (!BASE_URL) throw new ApiError("API URL is not configured", 0);

  let response: Response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method: options.method ?? "GET",
      headers: options.body ? { "Content-Type": "application/json" } : undefined,
      body: options.body ? JSON.stringify(options.body) : undefined,
      credentials: "include",
    });
  } catch {
    throw new ApiError("Can't reach the server. Check your connection.", 0);
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const err = data?.error ?? data;
    throw new ApiError(
      err?.message ?? "Something went wrong. Please try again.",
      response.status,
      err?.code,
      err?.details,
    );
  }

  return data as T;
}
