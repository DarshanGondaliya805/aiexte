import type { ReactNode } from "react";

const BASE_URL = import.meta.env.VITE_API_URL;
// 🔑 Get token
const getToken = () => localStorage.getItem("authToken");

// 🔥 COMMON FETCH WRAPPER (BEST PRACTICE)
const fetchWithAuth = async (url: string, options: any = {}) => {
  const token = getToken();

  if (!token) {
    throw new Error("No token found");
  }

  const res = await fetch(`${BASE_URL}${url}`, {
    ...options,
    headers: {
      ...(options.headers || {}),
      Authorization: `Bearer ${token}`,
    },
  });

  // ❌ Handle Unauthorized globally
  if (res.status === 401) {
    localStorage.clear();
    window.location.href = "/login";
    throw new Error("Session expired");
  }

  if (!res.ok) {
    const err = await res.text();
    throw new Error(err || "Something went wrong");
  }

  return res.json();
};

// ✅ GET PROFILE
export const getProfile = async () => {
  return fetchWithAuth("/api/auth/me", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });
};

// ✅ UPDATE PROFILE
export const updateProfile = async (user: any) => {
  return fetchWithAuth("/api/auth/me", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });
};

// ✅ UPLOAD AVATAR
export const uploadAvatar = async (file: File) => {
  const formData = new FormData();
  formData.append("avatar", file);

  const res = await fetchWithAuth("/api/auth/upload-avatar", {
    method: "POST",
    body: formData,
  });

  // 🔥 Handle multiple backend formats
  return res?.url || res?.data?.url || res?.data || "";
};



import { api } from "../api/apiClient";

// ✅ CLEAN INTERFACE (single definition)
export interface UserApiResponse {
  id: number;
  company: string;
  name: string;
  email: string;
  role: string;
  phone?: string;
  isActive?: boolean;
  status?: "Active" | "Inactive";
  created?: string;
  lastLogin?: string;
}

// ✅ FETCH USERS
export const fetchUsers = async (payload: {
  search: string;
  page: number;
  limit: number;
  sort: string;
}) => {
  return api.post<{ users: UserApiResponse[] }>(
    "/auth/admin/users",
    payload
  );
};

// ✅ CREATE USER
export const createUser = async (payload: {
  name: string;
  email: string;
  phone: string;
  password: string;
}) => {
  return api.post("/auth/admin/users/create", payload);
};

// ✅ UPDATE USER
export const updateUser = async (
  id: number,
  payload: {
    name: string;
    email: string;
    phone: string;
    password?: string;
    role: string;
    isActive: boolean;
  }
) => {
  return api.put(`/auth/admin/users/${id}`, payload);
};

// ✅ DELETE USER
export const deleteUserApi = async (id: number) => {
  return api.delete(`/auth/admin/users/${id}`);
};