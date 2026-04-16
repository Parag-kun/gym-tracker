import { z } from "zod";

export const getSessionsSchema = z.object({
  startDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format (YYYY-MM-DD)"),
  endDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format (YYYY-MM-DD)"),
});

export const sessionWorkoutSchema = z.object({
  id: z.number().int(),
  sets: z
    .array(
      z.object({
        rep: z.number().int(),
        weight: z.number(),
      }),
    )
    .min(1, "At least one set is required per workout"),
});

export const createSessionSchema = z.object({
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format (YYYY-MM-DD)"),
  workouts: z
    .array(sessionWorkoutSchema)
    .min(1, "At least one workout is required per session"),
});

export const updateSessionSchema = z.object({
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format (YYYY-MM-DD)")
    .optional(),
  workouts: z.array(sessionWorkoutSchema).optional(),
});

export const sessionIdSchema = z.object({
  id: z.string().regex(/^\d+$/).transform(Number),
});

export type GetSessionsInput = z.infer<typeof getSessionsSchema>;
export type CreateSessionInput = z.infer<typeof createSessionSchema>;
export type UpdateSessionInput = z.infer<typeof updateSessionSchema>;
