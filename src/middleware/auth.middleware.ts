import { NextFunction, Request, Response } from "express";
import { apiErrors } from "../utils/apiError";
import jwt from "jsonwebtoken";
declare module "express-serve-static-core" {
  interface Request {
    user?: any;
  }
}

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) next(apiErrors.unAuthorized("Unauthorized, no token"));

  let decoded;
  try {
    decoded = jwt.verify(token!, "access-14");
    req.user = decoded;
    next();
  } catch (error) {
    next(error);
  }
};
