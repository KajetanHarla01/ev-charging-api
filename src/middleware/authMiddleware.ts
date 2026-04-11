import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AppError } from "../errors/appError.js";

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  try {

    const authHeader = req.headers.authorization;
    if (!authHeader) {
      throw new AppError("No token provided", 401);
    }
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(
      token !,
      process.env.JWT_SECRET as string
    ) as unknown as { userId: number, role: string };
    (req as any).userId = decoded.userId;
    (req as any).role = decoded.role;
    next();

  } catch (err) {
    next(new AppError("Invalid token", 401));
  }
};