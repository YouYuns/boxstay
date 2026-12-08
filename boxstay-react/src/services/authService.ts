import instance from "@/api/interceptors";
import { apiClient } from "@/api/apiClient";
import type { AuthResponse, UserDto } from "@/shared/types/api";

export const authService = {
  login: (email: string, password: string) =>
    apiClient<AuthResponse>(() =>
      instance.post("/api/auth/login", { email, password }),
    ),

  signup: (payload: {
    email: string;
    password: string;
    name: string;
    phone?: string;
  }) =>
    apiClient<AuthResponse>(() => instance.post("/api/auth/signup", payload)),

  demoLogin: (type: "guest" | "host") =>
    apiClient<AuthResponse>(() =>
      instance.post(`/api/auth/demo-login?type=${type}`),
    ),

  me: () => apiClient<UserDto>(() => instance.get("/api/auth/me")),
};
