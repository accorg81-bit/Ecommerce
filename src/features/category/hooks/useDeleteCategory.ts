import { useState } from "react";
import toast from "react-hot-toast";
import { deleteCategory } from "@features/category/api/api";

export const useDeleteCategory = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleDeleteCategory = async (id: string, onSuccess: () => void) => {
    setLoading(true);
    setError(null);
    try {
      const payload = { voidRemarks: "mistake" };

      const response = await deleteCategory(id, payload);
      if (response.responseCode === "000") {
        toast.success(
          response.responseMessage || "Category deleted successfully"
        );
        onSuccess();
      } else {
        throw new Error(
          response.responseMessage || "Failed to delete category"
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

  return { deleteCategory: handleDeleteCategory, loading, error };
};
