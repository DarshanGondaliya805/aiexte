import { api } from "../api/apiClient";

export const listTransactions = async (params: {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
}) => {
  return await api.get("/transactions/user", params);
};

export const getTransactionStats = async () => {
  return await api.get("/transactions/user/summary/stats");
};