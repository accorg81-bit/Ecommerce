import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import type { VariantValueResponse } from "@variantType/types/types";
import { getVariantValues } from "@variantType/api/api";

export const useVariantValues = () => {
  const [variantValues, setVariantValues] = useState<
    VariantValueResponse["datas"]
  >([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchVariantValues = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getVariantValues();
      if (response.responseCode === "000") {
        setVariantValues(response.datas);
      } else {
        throw new Error(
          response.responseMessage || "Failed to fetch variant values"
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
    fetchVariantValues();
  }, []);

  return { variantValues, loading, error, refetch: fetchVariantValues };
};
