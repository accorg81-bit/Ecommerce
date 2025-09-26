import { z } from "zod";

export const createCategorySchema = z.object({
  categoryName: z.string().min(1, "Category name is required"),
  categoryUrl: z.string().min(1, "Category URL or image is required"),
  categoryAltText: z.string().optional(),
});

export type CreateCategoryFormData = z.infer<typeof createCategorySchema>;
