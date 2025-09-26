import { useState } from "react";
import toast from "react-hot-toast";
import type { EditVariantValueData } from "@variantType/types/types";
import { updateVariantValue } from "@variantType/api/api";

export const useEditVariantValue = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleEditVariantValue = async (
    id: string,
    data: EditVariantValueData,
    onSuccess: () => void
  ) => {
    setLoading(true);
    setError(null);
    try {
      const response = await updateVariantValue(id, data);
      if (response.responseCode === "000") {
        toast.success(
          response.responseMessage || "Variant value updated successfully"
        );
        onSuccess();
      } else {
        throw new Error(
          response.responseMessage || "Failed to update variant value"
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

  return { editVariantValue: handleEditVariantValue, loading, error };
};
