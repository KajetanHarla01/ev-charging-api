import type { NextFunction, Request, Response } from "express";
import { ForbiddenError } from "../errors/errors.js";

export const requireOwnership = (getResourceUserId: (req: Request) => number) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userId = (req as any).userId;
    const role = (req as any).role;
    const resourceUserId = getResourceUserId(req);
    if (role === "admin"){
        return next();
    }
    if (userId !== resourceUserId){
        throw new ForbiddenError("Not your resource");
    }
    next();
  };
};