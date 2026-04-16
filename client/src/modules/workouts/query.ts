import {
  useQuery,
  useMutation,
  useQueryClient,
  QueryClient,
} from "@tanstack/react-query";

import { useAPIError } from "@/utils/query";

import { fetchWorkouts, createWorkout, updateWorkout } from "./api";
import { CreateWorkoutParams } from "./interfaces";

export const useWorkoutsQuery = () => {
  return useQuery({
    queryKey: ["workouts"],
    queryFn: fetchWorkouts,
  });
};

export const useCreateWorkoutMutation = (
  options?: Omit<Parameters<typeof useMutation>[0], "mutationFn">,
) => {
  const queryClient = useQueryClient();
  return useMutation({
    ...options,
    mutationFn: createWorkout,
    onSuccess: (...params) => {
      queryClient.invalidateQueries({ queryKey: ["workouts"] });

      if (options?.onSuccess) {
        (options.onSuccess as any)(...params);
      }
    },
    onError: useAPIError("Failed to create workout"),
  });
};

export const useUpdateWorkoutMutation = (
  options?: Omit<Parameters<typeof useMutation>[0], "mutationFn">,
) => {
  const queryClient = useQueryClient();
  return useMutation({
    ...options,
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: Partial<CreateWorkoutParams>;
    }) => updateWorkout(id, data),
    onSuccess: (...params) => {
      queryClient.invalidateQueries({ queryKey: ["workouts"] });

      if (options?.onSuccess) {
        (options.onSuccess as any)(...params);
      }
    },
    onError: useAPIError("Failed to update workout"),
  });
};
