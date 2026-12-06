import { queryClient } from "@/lib/query-client";
import { withMinDuration } from "@/lib/min-duration";
import { uploadProfilePicture } from "@/feature/profile/profile-api";
import { useMutation } from "@tanstack/react-query";
import type { ImagePickerAsset } from "expo-image-picker";
import { forgotPassword, login, resetPassword, signUp } from "./auth-api";
import type { SignupValues } from "./schemas";
import { useSessionStore } from "./session-store";

const startSession = async (credentials: { email: string; password: string }) => {
  const { accessToken } = await login(credentials);
  useSessionStore.getState().setAccessToken(accessToken);
};

export const logout = () => {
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
