import { api } from "../api/apiClient";

export const listAdminTransactions = async (params: {
  page?: number;
  limit?: number;
  search?: string;
  status?: "success" | "failed" | "refunded";
  sort?: string; // e.g. "createdAt:desc" or "amount:asc"
  userId?: string;
}) => {
  return await api.get("/transactions/admin", params);
};

export const getTransactionStats = async () => {
  return await api.get("/transactions/user/summary/stats");
};