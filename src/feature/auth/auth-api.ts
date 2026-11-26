import { api } from "@/lib/api";
import type { SignupValues } from "./schemas";

export const signUp = ({ name, email, password }: SignupValues) =>
  api("/api/auth/sign-up/email", {
    method: "POST",
    body: { name, email, password },
  });
