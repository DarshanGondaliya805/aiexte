import { api } from "../api/apiclient";

// 📥 Get all inquiries
export const getInquiries = async (payload?: any) => {
  return api.post("/inquiry/admin/list", payload);
};

// 🔄 Update status
export const updateInquiryStatus = async (id: number, status: string) => {
  return api.put(`/inquiry/admin/${id}/status`, { status });
};

// ❌ Delete inquiry
export const deleteInquiry = async (id: number) => {
  return api.delete(`/inquiry/admin/${id}`);
};