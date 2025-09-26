import { useState } from "react";
import toast from "react-hot-toast";
import type { EditVariantTypeData } from "@variantType/types/types";
import { updateVariantType } from "@variantType/api/api";

export const useEditVariantType = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleEditVariantType = async (
    id: string,
    data: EditVariantTypeData,
    onSuccess: () => void
  ) => {
    setLoading(true);
    setError(null);
    try {
      const response = await updateVariantType(id, data);
      if (response.responseCode === "000") {
        toast.success(
          response.responseMessage || "Variant type updated successfully"
        );
        onSuccess();
      } else {
        throw new Error(
          response.responseMessage || "Failed to update variant type"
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

  return { editVariantType: handleEditVariantType, loading, error };
};
