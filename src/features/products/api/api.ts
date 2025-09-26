import { ApiClient } from "@shared/api/services/ApiClient";
import type {
  CreateProductData,
  CreateProductResponse,
  ProductDetailResponse,
  ProductResponse,
} from "@products/types/types";

const apiClient = new ApiClient();

// Fetch product list
export const getProducts = async (): Promise<ProductResponse> => {
  return apiClient.get<ProductResponse>("/product/list");
};

// GetById Product
export const getProductDetail = async (
  id: string
): Promise<ProductDetailResponse> => {
  return apiClient.get<ProductDetailResponse>(`/${id}/product`);
};

// Create Product
export const createProduct = async (
  data: CreateProductData
): Promise<CreateProductResponse> => {
  return apiClient.post<CreateProductResponse, CreateProductData>(
    "/product/create",
    data
  );
};

// Edit product
export const editProduct = async (
  id: string,
  data: CreateProductData
): Promise<CreateProductResponse> => {
  return apiClient.post<CreateProductResponse, CreateProductData>(
    `/product/${id}/edit`,
    data
  );
};

// Delete product
export const deleteProduct = async (
  id: string,
  payload: { voidRemarks: string }
): Promise<CreateProductResponse> => {
  return apiClient.post<CreateProductResponse, { voidRemarks: string }>(
    `/product/${id}/delete`,
    payload
  );
};
