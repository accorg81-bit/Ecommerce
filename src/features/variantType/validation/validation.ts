import { z } from "zod";

export const createVariantTypeSchema = z.object({
  variantType: z.string().min(1, "Variant type is required"),
});

export const editVariantTypeSchema = z.object({
  variantType: z.string().min(1, "Variant type is required"),
});

export const createVariantValueSchema = z.object({
  variantTypeId: z.string().min(1, "Variant type is required"),
  variantName: z.string().min(1, "Variant name is required"),
});

export const editVariantValueSchema = z.object({
  variantTypeId: z.string().min(1, "Variant type is required"),
  variantName: z.string().min(1, "Variant name is required"),
});

export type CreateVariantTypeFormData = z.infer<typeof createVariantTypeSchema>;
export type EditVariantTypeFormData = z.infer<typeof editVariantTypeSchema>;
export type CreateVariantValueFormData = z.infer<
  typeof createVariantValueSchema
>;
export type EditVariantValueFormData = z.infer<typeof editVariantValueSchema>;
