import  {  api, setAuthToken } from "../api/Apiclient";
import type { User } from "./user";

export type LoginPayload = {
  email: string;
  password: string;
};

export type SignupPayload = {
  name: string;
  email: string;
  phone: string;
  password: string;
};

export type AuthResponse = {
  success: boolean;
  message: string;
  token: string;
  user?: User;
  data?: User;
  role?: "admin" | "user" | string;
};

const normalizeAuth = (response: AuthResponse): AuthResponse => {
  const token = response.token;

  if (!token) {
    throw new Error("Authentication token not returned by server.");
  }

  // ✅ STORE TOKEN (IMPORTANT)
  localStorage.setItem("token", token);

  // ✅ ALSO SET IN API CLIENT
  setAuthToken(token);

  return response;
};

export const login = async (payload: LoginPayload): Promise<AuthResponse> => {
  const endpoint = payload.email === "admin@example.com" ? "/auth/admin/login" : "/auth/login";
  const response = await api.post<AuthResponse>(endpoint, payload);
  return normalizeAuth(response);
};

export const signup = async (payload: SignupPayload): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>("/auth/signup", payload);
  return normalizeAuth(response);
};

export const getMe = async (): Promise<User> => {
  return api.get<User>("/auth/me");
};
