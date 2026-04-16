import { Router } from "express";

import userRoutes from "./modules/users/route.js";
import categoryRoutes from "./modules/categories/route.js";
import workoutRoutes from "./modules/workouts/route.js";
import sessionRoutes from "./modules/sessions/route.js";

const v1Router = Router();

v1Router.use("/users", userRoutes);
v1Router.use("/categories", categoryRoutes);
v1Router.use("/workouts", workoutRoutes);
v1Router.use("/sessions", sessionRoutes);

export { v1Router };
