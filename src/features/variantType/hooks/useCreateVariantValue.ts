import { useState } from "react";
import toast from "react-hot-toast";
import type { CreateVariantValueData } from "@variantType/types/types";
import { createVariantValue } from "@variantType/api/api";

export const useCreateVariantValue = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleCreateVariantValue = async (
    data: CreateVariantValueData,
    onSuccess: () => void
  ) => {
    setLoading(true);
    setError(null);
    try {
      const response = await createVariantValue(data);
      if (response.responseCode === "000") {
        toast.success(
          response.responseMessage || "Variant value created successfully"
        );
        onSuccess();
      } else {
        throw new Error(
          response.responseMessage || "Failed to create variant value"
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

  return { createVariantValue: handleCreateVariantValue, loading, error };
};
