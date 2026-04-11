import type { Request, Response, NextFunction } from "express";
import { loginUser } from "../services/authService.js";
import { loginSchema } from "../schemas/authSchema.js";

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    
    const parsed = loginSchema.parse(req.body);
    const token = await loginUser(parsed.id);
    res.json({ token });

  } catch (err) {
    next(err);
  }
};