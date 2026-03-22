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
import { uploadMiddleware } from "../middleware/upload.middleware";

  const router = Router();
  router.post(
    "/",
    uploadMiddleware.single("image"),
    postProductController,
  );
  router.get("/", getProductsController);
  router.get("/:id", getOneProductController);
  router.delete(
    "/:id",
    // authMiddleware,
    // roleMiddleware(["ADMIN"]),
    deleteProductController,
  );
  router.patch(
    "/:id",
    authMiddleware,
    roleMiddleware(["ADMIN"]),
    updateProductController,
  );

  export default router;
