import { z } from "zod";

export const createWorkoutSchema = z.object({
  name: z.string().min(1),
  categoryIds: z.array(z.number()).optional(),
});

export const updateWorkoutSchema = z.object({
  name: z.string().min(1).optional(),
  status: z.enum(["ACTIVE", "INACTIVE"]).optional(),
  categoryIds: z.array(z.number()).optional(),
});

export type CreateWorkoutInput = z.infer<typeof createWorkoutSchema>;
export type UpdateWorkoutInput = z.infer<typeof updateWorkoutSchema>;
