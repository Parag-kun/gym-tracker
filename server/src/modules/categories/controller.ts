import * as CategoryService from "./service.js";
import { asyncWrapper } from "@/utils/async-wrapper.js";
import {
  createCategorySchema,
  updateCategorySchema,
  createCategoryGroupSchema,
  updateCategoryGroupSchema,
} from "./schema.js";

export const getCategoriesAndGroups = asyncWrapper(async () => {
  const result = await CategoryService.getCategoriesAndGroups();

  return {
    data: result,
    message: "Categories and groups fetched successfully",
  };
});

export const addCategory = asyncWrapper(async (req) => {
  const data = createCategorySchema.parse(req.body);

  const result = await CategoryService.addCategory(data);

  return { data: result, message: "Category added successfully", status: 201 };
});

export const addGroup = asyncWrapper(async (req) => {
  const data = createCategoryGroupSchema.parse(req.body);

  const result = await CategoryService.addGroup(data);

  return {
    data: result,
    message: "Category group added successfully",
    status: 201,
  };
});

export const updateCategory = asyncWrapper(async (req) => {
  const id = parseInt(req.params.id as string);
  const data = updateCategorySchema.parse(req.body);

  const result = await CategoryService.updateCategory(id, data);

  return { data: result, message: "Category updated successfully" };
});

export const updateGroup = asyncWrapper(async (req) => {
  const id = parseInt(req.params.id as string);
  const data = updateCategoryGroupSchema.parse(req.body);

  const result = await CategoryService.updateGroup(id, data);

  return { data: result, message: "Category group updated successfully" };
});

export const deleteCategory = asyncWrapper(async (req) => {
  const id = parseInt(req.params.id as string);

  const result = await CategoryService.deleteCategory(id);

  return { data: result, message: "Category deleted successfully" };
});

export const deleteGroup = asyncWrapper(async (req) => {
  const id = parseInt(req.params.id as string);

  const result = await CategoryService.deleteGroup(id);

  return { data: result, message: "Category group deleted successfully" };
});
