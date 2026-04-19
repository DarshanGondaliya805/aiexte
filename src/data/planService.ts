export const createPlan = async (data: any) => {
  try {
    const res = await fetch(
      `${BASE_URL}/plans/admin`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // add token if needed
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(data),
      }
    );

    if (!res.ok) {
      throw new Error("Failed to create plan");
    }

    return await res.json();
  } catch (error) {
    console.error("Create Plan Error:", error);
    throw error;
  }
};

const BASE_URL = import.meta.env.VITE_API_URL;
export const getPlans = async (payload: {
  search: string;
  page: number;
  limit: number;
  sort: string;
}) => {
  const token = localStorage.getItem("token"); // 👈 important

  const res = await fetch(`${BASE_URL}/plans/admin/all`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`, // ✅ REQUIRED
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || "Failed to fetch plans");
  }

  return res.json();
};


export const deletePlan = async (id: number) => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${BASE_URL}/plans/admin/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`, // 🔐 required
    },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || "Failed to delete plan");
  }

  return res.json();
};

export const updatePlan = async (id: number, data: any) => {
  const token = localStorage.getItem("token");

  const res = await fetch(
    `${BASE_URL}/plans/admin/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    }
  );

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || "Failed to update plan");
  }

  return res.json();
};