import { api } from "../api/Apiclient";

export type PlanStatus = "active" | "inactive" | string;

export type Plan = {
  id: number | string;
  title: string;
  subtitle: string;
  description: string;
  offerText: string;
  category: string;
  price: number;
  duration: number;
  status: PlanStatus;
  createdAt?: string;
};

export type PlanCreatePayload = Omit<Plan, "id" | "createdAt">;

export type PlanListPayload = {
  search: string;
  page: number;
  limit: number;
  sort: "ASC" | "DESC";
};

export type PlanListResponse = {
  plans: Plan[];
  total: number;
  page: number;
  limit: number;
};

const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";

const mockPlans: Plan[] = [
  {
    id: 1,
    title: "AiX Idea",
    subtitle: "Idea stage plan",
    description: "Recorded Video",
    offerText: "Basic plan for beginners",
    category: "online",
    price: 86,
    duration: 30,
    status: "active",
    createdAt: "18-04-2026 06:00 PM",
  },
  {
    id: 2,
    title: "AiX Starter",
    subtitle: "Beginner-friendly plan",
    description: "Get Started with AI",
    offerText: "Live training included",
    category: "online",
    price: 886,
    duration: 45,
    status: "active",
    createdAt: "18-04-2026 06:05 PM",
  },
  {
    id: 3,
    title: "AiX Ready",
    subtitle: "Implementation focused",
    description: "Level Up: Implement AI",
    offerText: "Most Popular plan",
    category: "online",
    price: 1986,
    duration: 60,
    status: "active",
    createdAt: "18-04-2026 06:10 PM",
  },
];

export const createPlan = async (payload: PlanCreatePayload): Promise<Plan> => {
  if (USE_MOCK) {
    return {
      id: Date.now(),
      createdAt: new Date().toLocaleString(),
      ...payload,
    };
  }

  return api.post<Plan>("/plans/admin", payload);
};

export const listPlans = async (
  payload: PlanListPayload
): Promise<PlanListResponse> => {
  if (USE_MOCK) {
    const filtered = mockPlans.filter((plan) => {
      const q = payload.search.toLowerCase();
      return (
        plan.title.toLowerCase().includes(q) ||
        plan.subtitle.toLowerCase().includes(q) ||
        plan.description.toLowerCase().includes(q) ||
        plan.offerText.toLowerCase().includes(q) ||
        plan.category.toLowerCase().includes(q) ||
        plan.status.toLowerCase().includes(q) ||
        String(plan.price).includes(q)
      );
    });

    const sorted = filtered.sort((a, b) =>
      payload.sort === "ASC" ? a.price - b.price : b.price - a.price
    );

    const start = (payload.page - 1) * payload.limit;
    const pageItems = sorted.slice(start, start + payload.limit);

    return {
      plans: pageItems,
      total: sorted.length,
      page: payload.page,
      limit: payload.limit,
    };
  }

  const response = await api.post<unknown>("/plans/admin/all", payload);
  const data = Array.isArray(response)
    ? response
    : (response as any).data ?? (response as any).plans ?? [];

  return {
    plans: data as Plan[],
    total: typeof (response as any).total === "number" ? (response as any).total : data.length,
    page: typeof (response as any).page === "number" ? (response as any).page : payload.page,
    limit: typeof (response as any).limit === "number" ? (response as any).limit : payload.limit,
  };
};

export const updatePlan = async (
  id: number | string,
  payload: PlanCreatePayload
): Promise<Plan> => {
  if (USE_MOCK) {
    return {
      id,
      createdAt: new Date().toLocaleString(),
      ...payload,
    };
  }

  return api.put<Plan>(`/plans/admin/${id}`, payload);
};

export const deletePlan = async (id: number | string): Promise<void> => {
  if (USE_MOCK) {
    return;
  }

  await api.delete<void>(`/plans/admin/${id}`);
};

type PlansByCategoryResponse = {
  plans?: Plan[];

  data?: {
    data?: Plan[];
  };
};

export const getPlansByCategory = async (params: {
  category: string;
  page?: number;
  limit?: number;
  sort?: string;
}): Promise<Plan[]> => {
  const query =
    new URLSearchParams(
      params as any
    ).toString();

  const res =
    await api.get<PlansByCategoryResponse>(
      `/plans/filter/by-category?${query}`
    );

  // ✅ SAFE RESPONSE
  const plans =
    Array.isArray(
      (res as PlansByCategoryResponse)
        ?.plans
    )
      ? (
          res as PlansByCategoryResponse
        ).plans!
      : Array.isArray(
            (
              res as PlansByCategoryResponse
            )?.data?.data
          )
        ? (
            res as PlansByCategoryResponse
          ).data!.data!
        : [];

  return plans;
};