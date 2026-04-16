import * as WorkoutService from "./service.js";
import { asyncWrapper } from "@/utils/async-wrapper.js";
import { createWorkoutSchema, updateWorkoutSchema } from "./schema.js";

export const getWorkouts = asyncWrapper(async (_req, res) => {
  const userId = res.locals.user.id;

  const workouts = await WorkoutService.getWorkouts(userId);

  return { data: { workouts }, message: "Workouts fetched successfully" };
});

export const addWorkout = asyncWrapper(async (req, res) => {
  const userId = res.locals.user.id;
  const data = createWorkoutSchema.parse(req.body);

  const workout = await WorkoutService.addWorkout(userId, data);

  return {
    data: { workout },
    message: "Workout added successfully",
    status: 201,
  };
});

export const updateWorkout = asyncWrapper(async (req, res) => {
  const userId = res.locals.user.id;
  const workoutId = parseInt(req.params.id as string);
  const data = updateWorkoutSchema.parse(req.body);

  const workout = await WorkoutService.updateWorkout(workoutId, userId, data);

  return { data: { workout }, message: "Workout updated successfully" };
});
