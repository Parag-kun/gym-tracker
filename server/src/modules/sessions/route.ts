import { Router } from "express";
import * as SessionController from "./controller.js";
import { authenticate } from "../users/middleware.js";

const router = Router();

router.use(authenticate);

router.get("/", SessionController.getSessionsHandler);
router.get("/:id", SessionController.getSessionHandler);
router.post("/", SessionController.createSessionHandler);
router.patch("/:id", SessionController.updateSessionHandler);
router.delete("/:id", SessionController.deleteSessionHandler);

export default router;
