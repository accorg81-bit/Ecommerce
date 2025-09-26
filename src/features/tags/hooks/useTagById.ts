import { useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import type { TagDetailResponse } from "@tags/types/types";
import { getTagById } from "@tags/api/api";

export const useTagById = (id: string) => {
  const [tag, setTag] = useState<TagDetailResponse["data"] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTags = useCallback(async () => {
      if (!id) return;
      setLoading(true);
      setError(null);
      try {
        const response = await getTagById(id);
        if (response.responseCode === "000") {
          setTag(response.data);
        } else {
          throw new Error(response.responseMessage || "Failed to fetch tag");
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
    fetchTags();
  }, [fetchTags]);

  const refetch = useCallback(() => {
    fetchTags();
  }, [fetchTags]);

  return { tag, loading, error, refetch };
};
