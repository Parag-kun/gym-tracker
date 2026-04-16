import { Request, Response, NextFunction } from "express";
import { env } from "@/utils/env.js";
import { AppError } from "@/utils/error.js";
import { logger } from "@/utils/logger.js";

export const errorMiddleware = (
  err: Error | AppError,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  let statusCode = 500;
  let message = "Internal Server Error";

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
  } else {
    // Log unexpected errors
    logger.error(err);
  }

  res.status(statusCode).json({
    status: "error",
    message,
    ...(env.NODE_ENV === "dev" && { stack: err.stack }),
  });
};
