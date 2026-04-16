import { Router } from "express";
import * as CategoriesController from "./controller.js";
import { authorize } from "../users/middleware.js";

const router = Router();

router.get("/", CategoriesController.getCategoriesAndGroups);

router.use(authorize(["ADMIN"]));

router.post("/", CategoriesController.addCategory);
router.post("/groups", CategoriesController.addGroup);
router.patch("/:id", CategoriesController.updateCategory);
router.patch("/groups/:id", CategoriesController.updateGroup);
router.delete("/:id", CategoriesController.deleteCategory);
router.delete("/groups/:id", CategoriesController.deleteGroup);

export default router;
