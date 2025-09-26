import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import type { ProductResponse } from "@products/types/types";
import { getProducts } from "@products/api/api";

export const useProducts = () => {
  const [products, setProducts] = useState<ProductResponse["datas"]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getProducts();
      if (response.responseCode === "000") {
        setProducts(response.datas);
      } else {
        throw new Error(response.responseMessage || "Failed to fetch products");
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
    fetchProducts();
  }, []);

  return { products, loading, error, refetch: fetchProducts };
};
