import { Request, Response, NextFunction } from "express";
import { ConflictError } from "./error.js";

export const asyncWrapper = (
  routeHandler: (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => Promise<{ data?: unknown; message?: string; status?: number }>,
) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const {
        data = {},
        message = "",
        status = 200,
      } = (await routeHandler(req, res, next)) ?? {};

      res.status(status).json({
        data,
        message,
      });
    } catch (error: any) {
      // Handle Postgres unique violation
      if (error.code === "23505") {
        return next(
          new ConflictError(`A record with this name already exists`),
        );
      }

      next(error);
    }
  };
};
