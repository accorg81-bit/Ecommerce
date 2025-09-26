import { useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import type { CategoryDetailResponse } from "@features/category/types/types";
import { getCategoryById } from "@features/category/api/api";

export const useCategory = (id: string) => {
  const [category, setCategory] = useState<CategoryDetailResponse["data"] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCategory = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const response = await getCategoryById(id);
      if (response.responseCode === "000") {
        setCategory(response.data);
      } else {
        throw new Error(response.responseMessage || "Failed to fetch category");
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
    fetchCategory();
  }, [fetchCategory]);

  const refetch = useCallback(() => {
    fetchCategory();
  }, [fetchCategory]);

  return { category, loading, error, refetch };
};