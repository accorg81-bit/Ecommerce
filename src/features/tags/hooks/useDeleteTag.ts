import { useState } from "react";
import toast from "react-hot-toast";
import { deleteTag } from "@tags/api/api";

export const useDeleteTag = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleDeleteTag = async (
    id: string,
    voidRemarks: string,
    onSuccess: () => void
  ) => {
    setLoading(true);
    setError(null);
    try {
      const response = await deleteTag(id, voidRemarks);
      if (response.responseCode === "000") {
        toast.success(response.responseMessage || "Tag deleted successfully");
        onSuccess();
      } else {
        throw new Error(response.responseMessage || "Failed to delete tag");
      }
    } catch (err: any) {
      const message = err.responseMessage || "Something went wrong";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return { deleteTag: handleDeleteTag, loading, error };
};
