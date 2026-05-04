import { api } from "../api/apiclient";

// 📥 LIST
export const getBlogs = (payload: any) =>
  api.post("/blogs/admin/list", payload);

// ➕ CREATE
export const createBlog = (data: FormData) =>
  api.post("/blogs/admin", data);

// ✏️ UPDATE
export const updateBlog = (id: number, data: FormData) =>
  api.put(`/blogs/admin/${id}`, data);

// ❌ DELETE
export const deleteBlog = (id: number) =>
  api.delete(`/blogs/admin/${id}`);