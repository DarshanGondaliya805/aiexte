export const BASE_URL = import.meta.env.VITE_API_URL;

// 🔑 Get token
const getToken = () => localStorage.getItem("authToken");

// 🔥 COMMON FETCH WRAPPER
export const fetchWithAuth = async (url: string, options: any = {}) => {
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

  // 🔐 Handle session expiry
  if (res.status === 401) {
    localStorage.clear();
    window.location.href = "/login";
    throw new Error("Session expired");
  }

  const contentType = res.headers.get("content-type");

  let data: any;
  if (contentType && contentType.includes("application/json")) {
    data = await res.json();
  } else {
    data = await res.text();
  }

  if (!res.ok) {
    throw new Error(data?.message || data || "Something went wrong");
  }

  return data;
};