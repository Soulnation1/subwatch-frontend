// Resolves or rejects with the promise's outcome, but never before `ms` has passed
export async function withMinDuration<T>(promise: Promise<T>, ms = 3000): Promise<T> {
  const [result] = await Promise.allSettled([
    promise,
    new Promise((resolve) => setTimeout(resolve, ms)),
  ]);
  if (result.status === "rejected") throw result.reason;
  return result.value;
}
