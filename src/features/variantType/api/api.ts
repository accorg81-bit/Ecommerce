import { ApiClient } from "@shared/api/services/ApiClient";
import type {
  CreateVariantTypeData,
  CreateVariantTypeResponse,
  DeleteVariantTypeResponse,
  DeleteVariantValueResponse,
  EditVariantTypeData,
  EditVariantTypeResponse,
  EditVariantValueData,
  EditVariantValueResponse,
  VariantTypeDetailResponse,
  VariantTypeResponse,
  VariantValueDetailResponse,
  VariantValueResponse,
} from "@variantType/types/types";

const apiClient = new ApiClient();

// Fetch variant type list
export const getVariantTypes = async (): Promise<VariantTypeResponse> => {
  return apiClient.get<VariantTypeResponse>("/variant-type/list");
};

// Create a variant type
export const createVariantType = async (
  data: CreateVariantTypeData
): Promise<CreateVariantTypeResponse> => {
  return apiClient.post<CreateVariantTypeResponse, CreateVariantTypeData>(
    "/variant-type/create",
    data
  );
};

// Fetch variant type by ID
export const getVariantTypeById = async (
  id: string
): Promise<VariantTypeDetailResponse> => {
  return apiClient.get<VariantTypeDetailResponse>(`/${id}/variant-type`);
};

// Delete a variant type by ID
export const deleteVariantType = async (
  id: string,
  voidRemarks: string
): Promise<DeleteVariantTypeResponse> => {
  return apiClient.post<DeleteVariantTypeResponse, { voidRemarks: string }>(
    `/variant-type/${id}/delete`,
    { voidRemarks }
  );
};

// Update a variant type by ID
export const updateVariantType = async (
  id: string,
  data: EditVariantTypeData
): Promise<EditVariantTypeResponse> => {
  return apiClient.post<EditVariantTypeResponse, EditVariantTypeData>(
    `/variant-type/${id}/edit`,
    data
  );
};

// Fetch variant value list
export const getVariantValues = async (): Promise<VariantValueResponse> => {
  return apiClient.get<VariantValueResponse>("/variant-value/list");
};

// Fetch variant value by ID
export const getVariantValueById = async (
  id: string
): Promise<VariantValueDetailResponse> => {
  return apiClient.get<VariantValueDetailResponse>(`/${id}/variant-value`);
};

// Delete a variant value by ID
export const deleteVariantValue = async (
  id: string,
  voidRemarks: string
): Promise<DeleteVariantValueResponse> => {
  return apiClient.post<DeleteVariantValueResponse, { voidRemarks: string }>(
    `/variant-value/${id}/delete`,
    { voidRemarks }
  );
};

// Create a variant value
export const createVariantValue = async (data: {
  variantTypeId: string;
  variantName: string;
}): Promise<CreateVariantTypeResponse> => {
  return apiClient.post<
    CreateVariantTypeResponse,
    { variantTypeId: string; variantName: string }
  >("/variant-value/create", data);
};

// Update a variant value by ID
export const updateVariantValue = async (
  id: string,
  data: EditVariantValueData
): Promise<EditVariantValueResponse> => {
  return apiClient.post<EditVariantValueResponse, EditVariantValueData>(
    `/variant-value/${id}/edit`,
    data
  );
};
