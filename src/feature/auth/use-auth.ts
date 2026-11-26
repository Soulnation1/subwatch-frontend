import { withMinDuration } from "@/lib/min-duration";
import { useMutation } from "@tanstack/react-query";
import { signUp } from "./auth-api";
import type { SignupValues } from "./schemas";

export const useSignUp = () =>
  useMutation({
    mutationFn: (values: SignupValues) => withMinDuration(signUp(values)),
  });
