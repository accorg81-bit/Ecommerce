import type {
  CategoryDetailResponse,
  CategoryResponse,
  CreateCategoryResponse,
  DeleteCategoryResponse,
} from "@features/category/types/types";
import { ApiClient } from "@shared/api/services/ApiClient";
import type { CreateCategoryFormData } from "@features/category/validation";

const apiClient = new ApiClient();

// Fetch category list
export const getCategories = async (): Promise<CategoryResponse> => {
  return apiClient.get<CategoryResponse>("/category/list");
};

// Fetch category by ID
export const getCategoryById = async (
  id: string
): Promise<CategoryDetailResponse> => {
  return apiClient.get<CategoryDetailResponse>(`/${id}/category`);
};

// Create a category with Base64 image
export const createCategory = async (
  data: CreateCategoryFormData
): Promise<CreateCategoryResponse> => {
  return apiClient.postBase64<CreateCategoryResponse>(
    "/category/create",
    "categoryUrl",
    data.categoryUrl,
    {
      categoryName: data.categoryName,
      categoryAltText: data.categoryAltText || null,
    }
  );
};

// Update a category by ID with Base64 image
export const updateCategory = async (
  id: string,
  data: CreateCategoryFormData
): Promise<CreateCategoryResponse> => {
  return apiClient.postBase64<CreateCategoryResponse>(
    `/category/${id}/edit`,
    "categoryUrl",
    data.categoryUrl,
    {
      categoryName: data.categoryName,
      categoryAltText: data.categoryAltText || null,
    }
  );
};

// Delete a category by ID
export const deleteCategory = async (
  id: string
): Promise<DeleteCategoryResponse> => {
  return apiClient.delete<DeleteCategoryResponse>(`/category/${id}/delete`);
};

export default apiClient;
