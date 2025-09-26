import { useState } from "react";
import toast from "react-hot-toast";
import { deleteVariantValue } from "@variantType/api/api";

export const useDeleteVariantValue = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleDeleteVariantValue = async (
    id: string,
    voidRemarks: string,
    onSuccess: () => void
  ) => {
    setLoading(true);
    setError(null);
    try {
      const response = await deleteVariantValue(id, voidRemarks);
      if (response.responseCode === "000") {
        toast.success(
          response.responseMessage || "Variant value deleted successfully"
        );
        onSuccess();
      } else {
        throw new Error(
          response.responseMessage || "Failed to delete variant value"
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

  return { deleteVariantValue: handleDeleteVariantValue, loading, error };
};
