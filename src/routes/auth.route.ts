import { Router } from "express";
import {
  loginController,
  logOutController,
  profileController,
  refreshController,
  registerController,
} from "../controllers/auth.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { uploadMiddleware } from "../middleware/upload.middleware";

const router = Router();
router.post("/register", uploadMiddleware.single("avatar"), registerController);
router.post("/login", loginController);
router.post("/refresh", refreshController);
router.post("/logout", logOutController);
router.post("/profile", authMiddleware, profileController);
export default router;
