import { queryClient } from "@/lib/query-client";
import { unregisterFromPushNotifications } from "@/feature/notifications/push";
import { withMinDuration } from "@/lib/min-duration";
import { uploadProfilePicture } from "@/feature/profile/profile-api";
import { useMutation } from "@tanstack/react-query";
import type { ImagePickerAsset } from "expo-image-picker";
import { forgotPassword, login, resetPassword, signUp } from "./auth-api";
import type { SignupValues } from "./schemas";
import { useSessionStore } from "./session-store";

const startSession = async (credentials: { email: string; password: string }) => {
  const { accessToken, user } = await login(credentials);
  const { returnTo, clearReturnTo, setSession } = useSessionStore.getState();
  // A different account must not see the previous user's cached data or screen.
  if (returnTo && returnTo.userId !== user.id) {
    queryClient.clear();
    clearReturnTo();
  }
  setSession(accessToken, user.id);
};

// Screen the user was on when the session expired, if the same account is back.
export const consumeReturnPath = () => {
  const { returnTo, userId, clearReturnTo } = useSessionStore.getState();
  clearReturnTo();
  return returnTo && returnTo.userId === userId ? returnTo.path : null;
};

export const logout = () => {
  // Needs the session token, so it must run before the session is cleared.
  unregisterFromPushNotifications();
  useSessionStore.getState().clearSession();
  queryClient.clear();
};

export const useLogin = () =>
  useMutation({
    mutationFn: (values: { email: string; password: string }) =>
      withMinDuration(startSession(values)),
  });

// Signup doesn't return a token, so sign in right after creating the account.
export const useSignUp = () =>
  useMutation({
    mutationFn: ({ values, picture }: { values: SignupValues; picture?: ImagePickerAsset | null }) =>
      withMinDuration(
        (async () => {
          await signUp(values);
          await startSession({ email: values.email, password: values.password });
          if (!picture) return { pictureFailed: false };
          try {
            const profile = await uploadProfilePicture(picture);
            queryClient.setQueryData(["profile"], profile);
            queryClient.invalidateQueries({ queryKey: ["dashboard"] });
            return { pictureFailed: false };
          } catch {
            return { pictureFailed: true };
          }
        })(),
      ),
  });

export const useForgotPassword = () => useMutation({ mutationFn: forgotPassword });

export const useResetPassword = () => useMutation({ mutationFn: resetPassword });
