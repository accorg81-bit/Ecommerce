import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { getTags } from "@tags/api/api";
import type { TagResponse } from "@tags/types/types";

export const useTags = () => {
  const [tags, setTags] = useState<TagResponse["datas"]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTags = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getTags();
      if (response.responseCode === "000") {
        setTags(response.datas);
      } else {
        throw new Error(response.responseMessage || "Failed to fetch tags");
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
    fetchTags();
  }, []);

  return { tags, loading, error, refetch: fetchTags };
};
