import type { CreateCategoryFormData } from "@category/validation";

export interface Category {
  id: string;
  Category: string;
  Url: string;
  "Alt Text": string | null;
  Status: boolean;
  Images: string | null;
}

export interface CategoryResponse {
  responseCode: string;
  responseMessage: string;
  datas: Category[];
}

export interface CreateCategoryData {
  categoryName: string;
  categoryUrl: string;
  categoryAltText: string;
}

export interface CreateCategoryResponse {
  responseCode: string;
  responseMessage: string;
  data?: Category;
  errors?: string[];
}

export interface CategoryDetailResponse {
  responseCode: string;
  responseMessage: string;
  data: Category;
}

export interface DeleteCategoryResponse {
  responseCode: string;
  responseMessage: string;
}

export interface ViewCategoryProps {
  category: Category;
}

// COMPONENTS TYPE
export interface CreateCategoryFormProps {
  onClose: () => void;
  onSuccess: () => void;
}

export interface EditCategoryFormProps {
  category: CreateCategoryFormData;
  onClose: () => void;
  onSuccess: () => void;
  id: string;
}

export interface CategoryTableProps {
  categories: Category[];
  handleView: (id: string) => void;
  handleEdit: (id: string) => void;
  handleDelete: (id: string) => void;
}
