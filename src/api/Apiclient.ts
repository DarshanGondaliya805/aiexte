export type ApiRequestConfig = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  headers?: HeadersInit;
  query?: Record<string, string | number | boolean | null | undefined>;
  skipAuth?: boolean;
};

const API_BASE_URL = (import.meta.env.VITE_API_URL ?? "http://localhost:4000").replace(/\/$/, "");

const API_ROOT = (import.meta.env.VITE_API_ROOT ?? "/api").replace(/^\/?/, "/");

const buildQueryString = (
  query?: Record<string, string | number | boolean | null | undefined>
) => {
  if (!query) return "";

  const params = Object.entries(query).reduce<string[]>((acc, [key, value]) => {
    if (value === undefined || value === null) return acc;
    acc.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`);
    return acc;
  }, []);

  return params.length ? `?${params.join("&")}` : "";
};

export const getAuthToken = () => localStorage.getItem("authToken");
export const setAuthToken = (token: string | null) => {
  if (token) {
    localStorage.setItem("authToken", token);
  } else {
    localStorage.removeItem("authToken");
  }
};

export const apiRequest = async <T>(path: string, config: ApiRequestConfig = {}): Promise<T> => {
  const url = `${API_BASE_URL}${API_ROOT}${path}${buildQueryString(config.query)}`;
  const token = getAuthToken();
  const headers = new Headers(config.headers);
  headers.set("Accept", "application/json");

  if (!config.skipAuth && token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const init: RequestInit = {
    method: config.method ?? "GET",
    headers,
  };

  if (config.body !== undefined && config.method !== "GET") {
    if (config.body instanceof FormData) {
      init.body = config.body;
      headers.delete("Content-Type");
    } else {
      headers.set("Content-Type", "application/json");
      init.body = JSON.stringify(config.body);
    }
  }

  const response = await fetch(url, init);
  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    const errorMessage = data?.message ?? response.statusText;
    throw new Error(errorMessage);
  }

  return (data?.data ?? data) as T;
};

export const api = {
  get: <T>(path: string, query?: ApiRequestConfig["query"], headers?: HeadersInit) =>
    apiRequest<T>(path, { method: "GET", query, headers }),
  post: <T>(path: string, body?: unknown, query?: ApiRequestConfig["query"], headers?: HeadersInit) =>
    apiRequest<T>(path, { method: "POST", body, query, headers }),
  put: <T>(path: string, body?: unknown, query?: ApiRequestConfig["query"], headers?: HeadersInit) =>
    apiRequest<T>(path, { method: "PUT", body, query, headers }),
  patch: <T>(path: string, body?: unknown, query?: ApiRequestConfig["query"], headers?: HeadersInit) =>
    apiRequest<T>(path, { method: "PATCH", body, query, headers }),
  delete: <T>(path: string, query?: ApiRequestConfig["query"], headers?: HeadersInit) =>
    apiRequest<T>(path, { method: "DELETE", query, headers }),
};
