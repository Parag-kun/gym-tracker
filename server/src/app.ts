import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import helmet from "helmet";
import { errorMiddleware } from "@/middlewares/error.js";
import { NotFoundError } from "@/utils/error.js";

import { v1Router } from "@/router.js";
import { loggerMiddleware } from "./middlewares/logger";

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(loggerMiddleware());

// Routes
app.use("/api/v1", v1Router);

// Health Check
app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({ status: "ok", timestamp: new Date().toISOString() });
});

// 404 handler
app.use((_req: Request, _res: Response, next: NextFunction) => {
  next(new NotFoundError());
});

// Error Handling
app.use(errorMiddleware);

export { app };
