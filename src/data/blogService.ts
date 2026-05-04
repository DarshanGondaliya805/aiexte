import { api } from "../api/Apiclient";

// 📥 LIST
export const getBlogs = (payload: any) =>
  api.post("/blogs/admin/list", payload);

// ➕ CREATE
export const createBlog = (data: any) =>
  api.post("/blogs/admin", data);

// ✏️ UPDATE
export const updateBlog = (id: number, data: any) =>
  api.put(`/blogs/admin/${id}`, data);

// ❌ DELETE
export const deleteBlog = (id: number) =>
  api.delete(`/blogs/admin/${id}`);