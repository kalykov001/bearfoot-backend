import { Router } from "express";
import {
  deleteProductController,
  getOneProductController,
  getProductsController,
  postProductController,
  updateProductController,
} from "../controllers/products.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { roleMiddleware } from "../middleware/role.middleware";

const router = Router();
router.post(
  "/",
  authMiddleware,
  roleMiddleware(["ADMIN"]),
  postProductController,
);
router.get("/", getProductsController);
router.get("/:id", getOneProductController);
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware(["ADMIN"]),
  deleteProductController,
);
router.patch(
  "/:id",
  authMiddleware,
  roleMiddleware(["ADMIN"]),
  updateProductController,
);

export default router;
