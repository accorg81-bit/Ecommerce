import { useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import type { VariantValueDetailResponse } from "@variantType/types/types";
import { getVariantValueById } from "@variantType/api/api";

export const useVariantValueById = (id: string) => {
  const [variantValue, setVariantValue] = useState<
    VariantValueDetailResponse["data"] | null
  >(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

    const fetchVariantValue = useCallback(async () => {
      if (!id) return;
      setLoading(true);
      setError(null);
      try {
        const response = await getVariantValueById(id);
        if (response.responseCode === "000") {
          setVariantValue(response.data);
        } else {
          throw new Error(
            response.responseMessage || "Failed to fetch variant value"
          );
        }
      } catch (err: any) {
        const message = err.responseMessage || "Something went wrong";
        setError(message);
        toast.error(message);
      } finally {
        setLoading(false);
      }
    }, [id]);

  useEffect(() => {
    fetchVariantValue();
  }, [fetchVariantValue]);

  const refetch = useCallback(() => {
    fetchVariantValue();
  }, [fetchVariantValue]);

  return { variantValue, loading, error, refetch };
};
