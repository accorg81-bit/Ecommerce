import { useState } from "react";
import toast from "react-hot-toast";
import { updateTag } from "@tags/api/api";
import type { EditTagData } from "@tags/types/types";

export const useEditTag = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleEditTag = async (
    id: string,
    data: EditTagData,
    onSuccess: () => void
  ) => {
    setLoading(true);
    setError(null);
    try {
      const response = await updateTag(id, data);
      if (response.responseCode === "000") {
        toast.success(response.responseMessage || "Tag updated successfully");
        onSuccess();
      } else {
        throw new Error(response.responseMessage || "Failed to update tag");
      }
    } catch (err: any) {
      const message = err.responseMessage || "Something went wrong";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return { editTag: handleEditTag, loading, error };
};
