import { useState } from "react";
import toast from "react-hot-toast";
import { deleteProduct } from "@features/products/api/api";

export const useDeleteProduct = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleDeleteProduct = async (id: string, onSuccess: () => void) => {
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
      const payload = { voidRemarks: "mistake" }; 
      const response = await deleteProduct(id, payload);
      if (response.responseCode === "000") {
        toast.success(
          response.responseMessage || "Product deleted successfully"
        );
        onSuccess();
      } else {
        throw new Error(response.responseMessage || "Failed to delete product");
      }
    } catch (err: any) {
      const message = err.message || "Something went wrong";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return { deleteProduct: handleDeleteProduct, loading, error };
};