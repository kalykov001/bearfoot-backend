import { NextFunction, Request, Response } from "express";

export const logger = (req: Request, res: Response, next: NextFunction) => {
  console.log(`time: ${new Date()}    method: ${req.method}  url: ${req.url}`);

  next();
};
