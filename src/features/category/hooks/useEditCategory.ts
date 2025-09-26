import { useState } from "react";
import toast from "react-hot-toast";
import { updateCategory } from "@features/category/api/api";
import type { CreateCategoryFormData } from "@features/category/validation";

export const useEditCategory = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleEditCategory = async (
    id: string,
    data: CreateCategoryFormData,
    onSuccess: () => void
  ) => {
    setLoading(true);
    setError(null);
    try {
      const response = await updateCategory(id, data);
      if (response.responseCode === "000") {
        toast.success(
          response.responseMessage || "Category updated successfully"
        );
        onSuccess();
      } else {
        throw new Error(
          response.responseMessage || "Failed to update category"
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

  return { editCategory: handleEditCategory, loading, error };
};
