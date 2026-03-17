import { NextFunction, Request, Response } from "express";
import { apiErrors } from "../utils/apiError";

export const roleMiddleware = (roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!roles.includes(req.user?.role))
      next(apiErrors.forbidden("role wrong"));
    next();
  };
};
