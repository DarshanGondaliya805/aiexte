// src/data/videoService.ts

import { api } from "../api/Apiclient";

/* ✅ INTERFACE */
export interface Video {
  id: number;
  title: string;
  description: string;
  planId: number;
  planName: string;
  fileUrl?: string;
  createdAt: string;
}

/* ✅ LIST VIDEOS (ADMIN) */
export const listVideos = async () => {
  return api.get<{ videos: Video[] }>("/videos/admin");
};

/* ✅ UPLOAD VIDEO */
export const uploadVideo = async (formData: FormData) => {
  return api.post("/videos/admin/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    } as any,
  });
};

/* ✅ DELETE VIDEO */
export const deleteVideo = async (id: number) => {
  return api.delete(`/videos/admin/${id}`);
};

/* ✅ USER VIDEO LIST */
export const listUserVideos = async () => {
  return api.get("/videos/user/list");
};

/* ✅ STREAM URL */
export const getVideoStreamUrl = (id: number) => {
  return `/videos/user/${id}/stream`;
};