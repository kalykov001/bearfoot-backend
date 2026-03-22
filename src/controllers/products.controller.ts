import { NextFunction, Request, Response } from "express";
import {
  deleteProductService,
  getOneProductService,
  getProductsService,
  postProductService,
} from "../services/products.service";

export const postProductController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { title, price, category, description  } = req.body 
     const image = req.file ? req.file.filename : "";
    const result= await postProductService({title, price, category, description  , image});
    res.status(201).json({
      message: "created successfully",
      data: result,
    });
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
  req: Request<{id : string}>,
  res: Response,
  next: NextFunction,
) => {
  try {
     const {id} = req.params
    const detail = await getOneProductService(Number(id))
    res.status(200).json({
      message: "Get one products successfully",
      data: detail 
    })
  } catch (error) {
    next(error);
  }
};

export const deleteProductController = async (
  req: Request<{id : string}>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const {id} = req.params
    const deleted = await deleteProductService(Number(id))
    res.status(200).json({
      message: "deleted successfully",
      deleted 
    })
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
