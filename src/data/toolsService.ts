import { api } from "../api/apiClient";

export const listToolsAdmin = async (params: {
  search?: string;
  page?: number;
  limit?: number;
  sort?: string;
  status?: string;
  category?: string;
}) => {
  const res = await api.post("/tools/admin/list", params);
  return (res as any)?.data?.data || (res as any)?.data || res;
};

export const createTool = async (data: any) => {
  const res = await api.post("/tools/admin", data);
  return (res as any)?.data || res;
};

export const updateTool = async (id: string, data: any) => {
  const res = await api.put(`/tools/admin/${id}`, data);
  return (res as any)?.data || res;
};

export const deleteTool = async (id: string) => {
  const res = await api.delete(`/tools/admin/${id}`);
  return (res as any)?.data || res;
};