import { Request, Response, NextFunction } from "express";
import { UnauthorizedError, ForbiddenError } from "@/utils/error.js";
import { verifyToken } from "./utils";

export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      throw new UnauthorizedError("Authentication token missing or invalid");
    }

    const decoded = verifyToken(token);

    res.locals.user = decoded;

    next();
  } catch (error) {
    next(new UnauthorizedError("Unauthorized access"));
  }
};

export const authorize = (roles: "ADMIN"[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    authenticate(req, res, (err) => {
      if (err) return next(err);

      const user = res.locals.user;

      if (roles.includes("ADMIN") && user.id !== 1) {
        return next(
          new ForbiddenError(
            "You do not have permission to perform this action",
          ),
        );
      }

      next();
    });
  };
};
