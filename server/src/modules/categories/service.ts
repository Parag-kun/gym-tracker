import { eq, inArray } from "drizzle-orm";
import { db } from "@/core/db/index.js";
import { Categories, CategoryGroups } from "@/core/db/schema.js";
import {
  CreateCategoryInput,
  UpdateCategoryInput,
  CreateCategoryGroupInput,
  UpdateCategoryGroupInput,
} from "./schema.js";

export const getCategoriesAndGroups = async () => {
  const [groups, categories] = await Promise.all([
    db.query.CategoryGroups.findMany(),
    db.query.Categories.findMany(),
  ]);

  return { groups, categories };
};

export const addCategory = async (data: CreateCategoryInput) => {
  const [newCategory] = await db.insert(Categories).values(data).returning();

  return newCategory;
};

export const addGroup = async (data: CreateCategoryGroupInput) => {
  const { categoryIds, ...groupData } = data;

  const [newGroup] = await db
    .insert(CategoryGroups)
    .values(groupData)
    .returning();

  if (categoryIds && categoryIds.length > 0) {
    await db
      .update(Categories)
      .set({ categoryGroupId: newGroup.id })
      .where(inArray(Categories.id, categoryIds));
  }

  return { ...newGroup, categoryIds };
};

export const updateCategory = async (id: number, data: UpdateCategoryInput) => {
  const [updatedCategory] = await db
    .update(Categories)
    .set(data)
    .where(eq(Categories.id, id))
    .returning();

  return updatedCategory;
};

export const updateGroup = async (
  id: number,
  data: UpdateCategoryGroupInput,
) => {
  const [updatedGroup] = await db
    .update(CategoryGroups)
    .set(data)
    .where(eq(CategoryGroups.id, id))
    .returning();

  return updatedGroup;
};

export const deleteCategory = async (id: number) => {
  await db.delete(Categories).where(eq(Categories.id, id));

  return { id };
};

export const deleteGroup = async (id: number) => {
  await db.delete(CategoryGroups).where(eq(CategoryGroups.id, id));

  return { id };
};
