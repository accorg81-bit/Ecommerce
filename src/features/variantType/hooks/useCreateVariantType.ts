import { useState } from "react";
import toast from "react-hot-toast";
import type { CreateVariantTypeFormData } from "@variantType/validation/validation";
import { createVariantType } from "@variantType/api/api";

export const useCreateVariantType = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const createVariantTypeHandler = async (
    data: CreateVariantTypeFormData,
    onSuccess: () => void
  ) => {
    setLoading(true);
    setError(null);
    try {
      const response = await createVariantType(data);
      if (response.responseCode === "000") {
        toast.success(
          response.responseMessage || "Variant type created successfully"
        );
        onSuccess();
      } else {
        throw new Error(
          response.responseMessage || "Failed to create variant type"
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

  return { createVariantType: createVariantTypeHandler, loading, error };
};
