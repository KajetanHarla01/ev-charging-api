import type { NextFunction, Request, Response } from "express";
import { ForbiddenError } from "../errors/errors.js";

export const requireRole = (role: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if((req as any).role !== role){
        throw new ForbiddenError("Access Denied");
    }
    next();
  };
};