import { z } from "zod";

export const createCategorySchema = z.object({
  name: z.string().min(1),
  categoryGroupId: z.number().optional(),
});

export const updateCategorySchema = z.object({
  name: z.string().min(1).optional(),
  categoryGroupId: z.number().optional().nullable(),
});

export const createCategoryGroupSchema = z.object({
  name: z.string().min(1),
  categoryIds: z.array(z.number()).optional(),
});

export const updateCategoryGroupSchema = z.object({
  name: z.string().min(1).optional(),
});

export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;
export type CreateCategoryGroupInput = z.infer<typeof createCategoryGroupSchema>;
export type UpdateCategoryGroupInput = z.infer<typeof updateCategoryGroupSchema>;
