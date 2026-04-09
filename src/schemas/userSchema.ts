import { z } from "zod";

export const createUserSchema = z.object({
    name: z.string().min(3).max(15).trim()
});
export const updateUserSchema = z.object({
    name: z.string().min(3).max(15).trim().optional()
});
export const idParamSchema = z.object({
    id: z.coerce.number()
});