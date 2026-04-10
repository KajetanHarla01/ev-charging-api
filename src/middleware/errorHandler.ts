import { AppError } from "../errors/appError.js";

export const errorHandler = (err: any, req: any, res: any, next: any) => {

  // custom error
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: err.message
    });
  }

  // Zod
  if (err.name === "ZodError") {
    return res.status(400).json({
      error: "Validation error",
      details: err.errors
    });
  }

  // fallback
  res.status(500).json({ error: "Internal server error" });
};