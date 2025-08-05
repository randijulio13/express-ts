import ValidationException from "@/exception/ValidationException";
import { Request, Response, NextFunction } from "express";

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  if (err instanceof ValidationException) {
    res.status(400).json({ message: err.message });
  } else {
    res.status(500).json({ message: "Internal server error" });
  }
};
