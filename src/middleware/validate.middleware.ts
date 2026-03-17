import { NextFunction, Request, Response } from "express";
import { ZodSchema } from "zod";

export const validate = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const response = schema.safeParse(req.body);

      if (!response.success) {
        res.status(400).json({
          message: response.error.flatten().fieldErrors,
        });
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};
