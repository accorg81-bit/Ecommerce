import { useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import type { VariantTypeDetailResponse } from "@variantType/types/types";
import { getVariantTypeById } from "@variantType/api/api";

export const useVariantTypeById = (id: string) => {
  const [variantType, setVariantType] = useState<
    VariantTypeDetailResponse["data"] | null
  >(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

    const fetchVariantType = useCallback(async () => {
      if (!id) return;
      setLoading(true);
      setError(null);
      try {
        const response = await getVariantTypeById(id);
        if (response.responseCode === "000") {
          setVariantType(response.data);
        } else {
          throw new Error(
            response.responseMessage || "Failed to fetch variant type"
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
    fetchVariantType();
  }, [fetchVariantType]);

  const refetch = useCallback(() => {
    fetchVariantType();
  }, [fetchVariantType]);

  return { variantType, loading, error, refetch };
};
