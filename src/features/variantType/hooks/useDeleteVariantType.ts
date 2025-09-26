import { useState } from "react";
import toast from "react-hot-toast";
import { deleteVariantType } from "@variantType/api/api";

export const useDeleteVariantType = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleDeleteVariantType = async (
    id: string,
    voidRemarks: string,
    onSuccess: () => void
  ) => {
    setLoading(true);
    setError(null);
    try {
      const response = await deleteVariantType(id, voidRemarks);
      if (response.responseCode === "000") {
        toast.success(
          response.responseMessage || "Variant type deleted successfully"
        );
        onSuccess();
      } else {
        throw new Error(
          response.responseMessage || "Failed to delete variant type"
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

  return { deleteVariantType: handleDeleteVariantType, loading, error };
};
