import { ApiClient } from "@shared/api/services/ApiClient";
import type {
  TagResponse,
  TagDetailResponse,
  CreateTagResponse,
  CreateTagData,
  EditTagData,
  EditTagResponse,
  DeleteTagResponse,
} from "@tags/types/types";

const apiClient = new ApiClient();

// Fetch tag list
export const getTags = async (): Promise<TagResponse> => {
  return apiClient.get<TagResponse>("/tag/list");
};

// Fetch tag by ID
export const getTagById = async (id: string): Promise<TagDetailResponse> => {
  return apiClient.get<TagDetailResponse>(`/${id}/tag`);
};

// Create a tag
export const createTag = async (
  data: CreateTagData
): Promise<CreateTagResponse> => {
  return apiClient.post<CreateTagResponse, CreateTagData>("/tag/create", data);
};

// Update a tag by ID
export const updateTag = async (
  id: string,
  data: EditTagData
): Promise<EditTagResponse> => {
  return apiClient.post<EditTagResponse, EditTagData>(`/tag/${id}/edit`, data);
};

// Delete a tag by ID (POST with voidRemarks)
export const deleteTag = async (
  id: string,
  voidRemarks: string
): Promise<DeleteTagResponse> => {
  return apiClient.post<DeleteTagResponse, { voidRemarks: string }>(
    `/tag/${id}/delete`,
    { voidRemarks }
  );
};
