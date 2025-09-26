import { useState } from "react";
import toast from "react-hot-toast";
import { editProduct } from "@features/products/api/api";
import type { CreateProductData } from "@features/products/types/types";

export const useEditProduct = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleEditProduct = async (
    id: string,
    data: CreateProductData,
    onSuccess: () => void
  ) => {
    setLoading(true);
    setError(null);
    try {
      const token = sessionStorage.getItem("token");
      const storeId = sessionStorage.getItem("storeId");
      if (!token) {
        throw new Error("No authentication token found");
      }
      if (!storeId) {
        throw new Error("No store ID found");
      }
      const response = await editProduct(id, {
        ...data,
        product: {
          ...data.product,
          storeId,
        },
      });
      if (response.responseCode === "000") {
        toast.success(
          response.responseMessage || "Product updated successfully"
        );
        onSuccess();
      } else {
        throw new Error(response.responseMessage || "Failed to update product");
      }
    } catch (err: any) {
      const message = err.message || "Something went wrong";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return { editProduct: handleEditProduct, loading, error };
};