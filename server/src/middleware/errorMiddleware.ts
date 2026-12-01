import { Request, Response, NextFunction } from "express";
import logger from "../utils/logger";

const errorHandler = (
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  logger.error(error);

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};

export default errorHandler;