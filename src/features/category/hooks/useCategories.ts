import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import type { CategoryResponse } from "@category/types/types";
import { getCategories } from "@category/api/api";

export const useCategories = () => {
  const [categories, setCategories] = useState<CategoryResponse["datas"]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCategories = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getCategories();
      if (response.responseCode === "000") {
        setCategories(response.datas);
      } else {
        throw new Error(
          response.responseMessage || "Failed to fetch categories"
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
    fetchCategories();
  }, []);

  return { categories, loading, error, refetch: fetchCategories };
};
