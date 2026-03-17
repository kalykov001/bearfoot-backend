import { NextFunction, Request, Response } from "express";
import {
  loginService,
  logOutService,
  refreshService,
  registerService,
} from "../services/auth.service";
import { email } from "zod";

export const registerController = async (
  req: Request<
    {},
    {},
    {
      email: string;
      password: string;
      name: string;
    }
  >,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email, name, password } = req.body;
    const avatar = req.file ? `/uploads/${req.file.filename}` : "";
    const user = await registerService(email, password, name, avatar);

    res.status(201).json({
      message: "Registered",
      user,
    });
  } catch (error) {
    next(error);
  }
};

export const loginController = async (
  req: Request<
    {},
    {},
    {
      email: string;
      password: string;
      name: string;
      avatar: any;
    }
  >,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email, password } = req.body;

    const { user, accessToken, refreshToken } = await loginService(
      email,
      password,
    );
    res.cookie("refreshToken", refreshToken);

    res.status(200).json({
      message: "Loginned",
      user,
      accessToken,
    });
  } catch (error) {
    next(error);
  }
};
export const refreshController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const refreshToken = req.cookies.refreshToken;
    const result = await refreshService(refreshToken);
    res.status(200).json({
      message: "refreshed",
      accesToken: result.accessToken,
    });
  } catch (error) {
    next(error);
  }
};
export const logOutController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const refreshToken = req.cookies.refreshToken;
    const result = await logOutService(refreshToken);
    res.status(202).json({
      message: "Logout",
      email: result,
    });
  } catch (error) {
    next(error);
  }
};
export const profileController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
  } catch (error) {
    next(error);
  }
};
