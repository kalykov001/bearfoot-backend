import express from "express";
import productsRouter from "./routes/products.route";
import { errorHandler } from "./middleware/errorHandler.middleware";
import { logger } from "./middleware/logger.middleware";
import authRouter from "./routes/auth.route";
const createApi = () => {
  const app = express();
  app.use(express.json());
  app.use(express.static("src/uploads"));
  app.use(logger);
  app.use("/products", productsRouter);
  app.use("/auth", authRouter);
  app.use(errorHandler);
  return app;
};

export default createApi;
