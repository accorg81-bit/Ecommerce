import { useState } from "react";
import toast from "react-hot-toast";
import type { CreateCategoryFormData } from "@features/category/validation";
import { createCategory } from "@features/category/api/api";

export const useCreateCategory = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleCreateCategory = async (
    data: CreateCategoryFormData,
    onSuccess: () => void
  ) => {
    setLoading(true);
    setError(null);
    try {
      const response = await createCategory(data);
      if (response.responseCode === "000") {
        toast.success(
          response.responseMessage || "Category created successfully"
        );
        onSuccess();
      } else {
        throw new Error(
          response.responseMessage || "Failed to create category"
        );
      }
    } catch (err: any) {
      const message = err.responseMessage || "Something went wrong";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return { createCategory: handleCreateCategory, loading, error };
};
