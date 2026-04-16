import { eq, and } from "drizzle-orm";
import { db } from "@/core/db/index.js";
import { Workouts, WorkoutCategories } from "@/core/db/schema.js";
import { CreateWorkoutInput, UpdateWorkoutInput } from "./schema.js";
import { NotFoundError } from "@/utils/error.js";

export const getWorkouts = async (userId: number) => {
  const workouts = await db.query.Workouts.findMany({
    where: eq(Workouts.userId, userId),
    with: {
      workoutCategories: {
        with: {
          category: true,
        },
      },
    },
  });

  const workoutsTransformed = workouts.map((workout) => ({
    ...workout,
    workoutCategories: undefined,
    categoryIds: workout.workoutCategories.map((wc) => wc.categoryId),
  }));

  return workoutsTransformed;
};

export const addWorkout = async (userId: number, data: CreateWorkoutInput) => {
  const { categoryIds, ...workoutData } = data;

  return await db.transaction(async (tx) => {
    const [newWorkout] = await tx
      .insert(Workouts)
      .values({ ...workoutData, userId })
      .returning();

    if (categoryIds && categoryIds.length > 0) {
      await tx.insert(WorkoutCategories).values(
        categoryIds.map((categoryId) => ({
          workoutId: newWorkout.id,
          categoryId,
        })),
      );
    }

    return newWorkout;
  });
};

export const updateWorkout = async (
  workoutId: number,
  userId: number,
  data: UpdateWorkoutInput,
) => {
  const { categoryIds, ...workoutData } = data;

  const updatedWorkout = await db.transaction(async (tx) => {
    const [updatedWorkout] = await tx
      .update(Workouts)
      .set(workoutData)
      .where(and(eq(Workouts.id, workoutId), eq(Workouts.userId, userId)))
      .returning();

    if (!updatedWorkout) return null;

    if (categoryIds !== undefined) {
      // Remove existing associations
      await tx
        .delete(WorkoutCategories)
        .where(eq(WorkoutCategories.workoutId, workoutId));

      // Add new associations
      if (categoryIds.length > 0) {
        await tx.insert(WorkoutCategories).values(
          categoryIds.map((categoryId) => ({
            workoutId,
            categoryId,
          })),
        );
      }
    }

    return updatedWorkout;
  });

  if (!updatedWorkout) {
    throw new NotFoundError(
      "Workout not found or you don't have permission to update it",
    );
  }

  return updatedWorkout;
};
