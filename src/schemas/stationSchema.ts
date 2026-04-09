import { z } from "zod";

export const createStationSchema = z.object({
  name: z.string().trim().min(1),
  price: z.number().positive()
});
export const updateStationSchema = z.object({
  name: z.string().trim().optional(),
  price: z.number().positive().optional(),
  isActive: z.boolean().optional()
});
export const idParamSchema = z.object({
    id: z.coerce.number()
});