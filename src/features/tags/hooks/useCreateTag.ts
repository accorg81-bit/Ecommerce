import { useState } from "react";
import toast from "react-hot-toast";
import type { CreateTagFormData } from "@tags/validation";
import { createTag } from "@tags/api/api";

export const useCreateTag = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const createTagHandler = async (
    data: CreateTagFormData,
    onSuccess: () => void
  ) => {
    setLoading(true);
    setError(null);
    try {
      const response = await createTag(data);
      if (response.responseCode === "000") {
        toast.success(response.responseMessage || "Tag created successfully");
        onSuccess();
      } else {
        throw new Error(response.responseMessage || "Failed to create tag");
      }
    } catch (err: any) {
      const message = err.responseMessage || "Something went wrong";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return { createTag: createTagHandler, loading, error };
};
