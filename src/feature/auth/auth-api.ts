import { api } from "@/lib/api";
import type { SignupValues } from "./schemas";

export type AuthUser = { id: string; fullName: string; email: string; profilePicture: string | null };
export type LoginResult = { accessToken: string; user: AuthUser };

export const signUp = ({ name, email, password }: SignupValues) =>
  api("/api/auth/signup", {
    method: "POST",
    body: { fullName: name, email, password },
    auth: false,
  });

export const login = (body: { email: string; password: string }) =>
  api<LoginResult>("/api/auth/login", { method: "POST", body, auth: false });

export const forgotPassword = (email: string) =>
  api("/api/auth/forgot-password", { method: "POST", body: { email }, auth: false });

export const resetPassword = (body: { token: string; newPassword: string }) =>
  api("/api/auth/reset-password", { method: "POST", body, auth: false });
