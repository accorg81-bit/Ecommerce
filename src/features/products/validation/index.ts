import { z } from "zod";

export const createProductSchema = z.object({
  title: z.string().min(1, "Title is required"),
  bodyHtml: z.string().min(1, "Description is required"),
  price: z.number().min(0, "Price must be non-negative"),
  sku: z.string().min(1, "SKU is required"),
  isActive: z.boolean(),
  stockQuantity: z.number().min(0, "Stock quantity must be non-negative"),
  categoryId: z.string().min(1, "Category is required"),
  tagIds: z.array(z.string()).min(1, "At least one tag is required"),
  productVariants: z
    .array(
      z.object({
        sku: z.string().min(1, "Variant SKU is required"),
        price: z.number().min(0, "Variant price must be non-negative"),
        variantValueId: z.string().min(1, "Variant value is required"),
      })
    )
    .min(1, "At least one variant is required"),
  productImages: z
    .array(
      z.object({
        url: z.string().url("Invalid URL"),
        altText: z.string().min(1, "Alt text is required"),
        isMain: z.boolean(),
      })
    )
    .min(1, "At least one image is required"),
});

export type CreateProductFormData = z.infer<typeof createProductSchema>;
export const editProductSchema = createProductSchema;
