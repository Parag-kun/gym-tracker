import gymTrackerAxios from "@/core/axios";
import { APIResponse } from "@/core/interfaces";

import { Workout, CreateWorkoutParams } from "./interfaces";

interface FetchWorkoutsResponse {
  workouts: Workout[];
}

export const fetchWorkouts = async () => {
  const response =
    await gymTrackerAxios.get<APIResponse<FetchWorkoutsResponse>>("/workouts");

  return response.data.data.workouts;
};

export const createWorkout = async (data: CreateWorkoutParams) => {
  const response = await gymTrackerAxios.post("/workouts", data);

  return response.data;
};

export const updateWorkout = async (
  id: number,
  data: Partial<CreateWorkoutParams>,
) => {
  const response = await gymTrackerAxios.patch(`/workouts/${id}`, data);

  return response.data;
};
