// src/services/meetingService.ts

import { api } from "../api/apiClient";


export const getAdminMeetings = async () => {
  return api.get("/meetings/admin");
};

export const createMeeting = async (payload: any) => {
  return api.post("/meetings/admin", payload);
};

export const updateMeeting = async (id: number, payload: any) => {
  return api.put(`/meetings/admin/${id}`, payload);
};

export const deleteMeeting = async (id: number) => {
  return api.delete(`/meetings/admin/${id}`);
};