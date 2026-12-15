import { z } from "zod";

export const toggleProductVisibilitySchema = z.object({
  productId: z.string().uuid(),
  isHidden: z.boolean(),
});

export type ToggleProductVisibilitySchema = z.infer<
  typeof toggleProductVisibilitySchema
>;
