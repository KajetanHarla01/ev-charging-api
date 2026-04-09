import { z } from "zod";

export const idParamSchema = z.object({
    id: z.coerce.number()
});
export const startSessionSchema = z.object({
    userId: z.coerce.number(),
    stationId: z.coerce.number()
});