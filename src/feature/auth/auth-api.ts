import { api } from "@/lib/api";
import type { SignupValues } from "./schemas";

export const signUp = ({ name, email, password }: SignupValues) =>
  api("/api/auth/signup", {
    method: "POST",
    body: { fullName: name, email, password },
    auth: false,
  });
