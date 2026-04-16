import { Router } from "express";
import * as UserController from "./controller.js";

const router = Router();

router.post("/login", UserController.login);
router.post("/otp", UserController.verifyOtp);

export default router;
