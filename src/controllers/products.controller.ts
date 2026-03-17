import { NextFunction, Request, Response } from "express";
import { getProductsService } from "../services/products.service";
import { date } from "zod";

export const postProductController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
  } catch (error) {
    next(error);
  }
};
export const getProductsController = async (
  req: Request<
    {},
    {},
    {},
    {
      page: number;
      limit: number;
      minPrice: number;
      maxPrice: number;
      search: string;
      category: string;
    }
  >,
  res: Response,
  next: NextFunction,
) => {
  try {
    const query = req.query;
    const result = await getProductsService(query);
    res.status(200).json({
      message: "products",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const getOneProductController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
  } catch (error) {
    next(error);
  }
};

export const deleteProductController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
  } catch (error) {
    next(error);
  }
};

export const updateProductController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
  } catch (error) {
    next(error);
  }
};
