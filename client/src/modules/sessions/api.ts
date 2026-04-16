import { APIResponse } from "@/core/interfaces";
import gymTrackerAxios from "@/core/axios";
import { Session, SessionParams, CreateSessionParams } from "./interfaces";

interface FetchSessionsResponse {
  sessions: Session[];
}

export const fetchSessions = async (params: SessionParams) => {
  const response = await gymTrackerAxios.get<
    APIResponse<FetchSessionsResponse>
  >("/sessions", {
    params,
  });

  return response.data.data.sessions;
};

export const fetchSessionById = async (id: number) => {
  const response = await gymTrackerAxios.get<APIResponse<{ session: Session }>>(
    `/sessions/${id}`,
  );

  return response.data.data.session;
};

export const updateSession = async (id: number, data: Partial<Session>) => {
  const response = await gymTrackerAxios.patch<
    APIResponse<{ session: Session }>
  >(`/sessions/${id}`, data);

  return response.data.data.session;
};

export const createSession = async (data: CreateSessionParams) => {
  const response = await gymTrackerAxios.post<
    APIResponse<{ session: Session }>
  >("/sessions", data);

  return response.data.data.session;
};

export const deleteSession = async (id: number) => {
  const response = await gymTrackerAxios.delete<
    APIResponse<{ session: Session }>
  >(`/sessions/${id}`);

  return response.data.data.session;
};
