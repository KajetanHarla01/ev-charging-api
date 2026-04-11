import { z } from "zod";

export const roleSchema = z.enum(["USER", "ADMIN"]);
export type Role = z.infer<typeof roleSchema>;

export const createUserSchema = z.object({
    name: z.string().min(3).max(15).trim(),
    role: roleSchema
});
export const updateUserSchema = z.object({
    name: z.string().min(3).max(15).trim().optional(),
    role: roleSchema.optional()
});
export const idParamSchema = z.object({
    id: z.coerce.number()
});