import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { useAPIError } from "@/utils/query";

import { fetchSessions, fetchSessionById, updateSession, createSession, deleteSession } from "./api";
import { Session, SessionParams, CreateSessionParams } from "./interfaces";

export const useSessionsQuery = (params: SessionParams) => {
  return useQuery({
    queryKey: ["sessions", params],
    queryFn: () => fetchSessions(params),
    placeholderData: (previousData) => previousData,
    meta: {
      onError: useAPIError("Failed to fetch sessions"),
    },
  });
};

export const useSessionQuery = (id: number) => {
  return useQuery({
    queryKey: ["sessions", id],
    queryFn: () => fetchSessionById(id),
    meta: {
      onError: useAPIError("Failed to fetch session details"),
    },
  });
};

export const useUpdateSessionMutation = (options?: {
  onSuccess?: (session: Session) => void;
}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Session> }) =>
      updateSession(id, data),
    onSuccess: (session) => {
      queryClient.invalidateQueries({ queryKey: ["sessions"] });
      options?.onSuccess?.(session);
    },
    meta: {
      onError: useAPIError("Failed to update session"),
    },
  });
};

export const useCreateSessionMutation = (options?: {
  onSuccess?: (session: Session) => void;
}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateSessionParams) => createSession(data),
    onSuccess: (session) => {
      queryClient.invalidateQueries({ queryKey: ["sessions"] });
      options?.onSuccess?.(session);
    },
    meta: {
      onError: useAPIError("Failed to create session"),
    },
  });
};

export const useDeleteSessionMutation = (options?: {
  onSuccess?: (session: Session) => void;
}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteSession(id),
    onSuccess: (session) => {
      queryClient.invalidateQueries({ queryKey: ["sessions"] });
      options?.onSuccess?.(session);
    },
    meta: {
      onError: useAPIError("Failed to delete session"),
    },
  });
};
