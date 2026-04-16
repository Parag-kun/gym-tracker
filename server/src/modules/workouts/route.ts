import { Router } from "express";
import * as WorkoutController from "./controller.js";
import { authenticate } from "../users/middleware.js";

const router = Router();

router.use(authenticate);

router.get("/", WorkoutController.getWorkouts);
router.post("/", WorkoutController.addWorkout);
router.patch("/:id", WorkoutController.updateWorkout);

export default router;
