import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { getProductDetail } from "@features/products/api/api";
import type { CreateProductData } from "@features/products/types/types";

export const useProductDetail = (id: string) => {
  const [data, setData] = useState<CreateProductData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDetail = async () => {
      if (!id) return;
      setLoading(true);
      setError(null);
      try {
        const response = await getProductDetail(id);
        if (response.responseCode === "000") {
          setData(response.data);
        } else {
          throw new Error(response.responseMessage || "Failed to fetch product details");
        }
      } catch (err: any) {
        const message = err.message || "Something went wrong";
        setError(message);
        toast.error(message);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [id]);

  return { data, loading, error };
};