import { z } from "zod";

export const createTagSchema = z.object({
  tagName: z.string().min(1, "Tag name is required"),
});

export const editTagSchema = z.object({
  tagName: z.string().min(1, "Tag name is required"),
});

export type EditTagFormData = z.infer<typeof editTagSchema>;
export type CreateTagFormData = z.infer<typeof createTagSchema>;
