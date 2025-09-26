import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import type { VariantTypeResponse } from "@variantType/types/types";
import { getVariantTypes } from "@variantType/api/api";

export const useVariantTypes = () => {
  const [variantTypes, setVariantTypes] = useState<
    VariantTypeResponse["datas"]
  >([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchVariantTypes = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getVariantTypes();
      if (response.responseCode === "000") {
        setVariantTypes(response.datas);
      } else {
        throw new Error(
          response.responseMessage || "Failed to fetch variant types"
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

  useEffect(() => {
    fetchVariantTypes();
  }, []);

  return { variantTypes, loading, error, refetch: fetchVariantTypes };
};
