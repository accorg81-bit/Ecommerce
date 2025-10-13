export interface Product {
  id: string;
  Url: string;
  "Alt Text": string | null;
  Product: string;
  Category: string;
  Price: number;
  "Remaining Stock": number;
}

export interface ProductResponse {
  responseCode: string;
  responseMessage: string;
  datas: Product[];
}

export interface ViewProductProps {
  product: Product;
}

export interface ProductDetail {
  title: string;
  bodyHtml: string;
  price: number;
  sku: string;
  storeId: string;
  isActive: boolean;
  stockQuantity: number;
}

export interface ProductVariant {
  sku: string;
  price: number;
  variantValueId: string;
}

export interface ProductImage {
  url: string;
  altText: string;
  isMain: boolean;
}

export interface CreateProductData {
  product: ProductDetail;
  category: {
    categoryId: string;
  };
  tags: { tagId: string }[];
  productVariants: ProductVariant[];
  productImages: ProductImage[];
}

export interface CreateProductResponse {
  responseCode: string;
  responseMessage: string;
  data?: ProductDetail;
  errors?: string[];
}

export interface ProductDetailResponse {
  responseCode: string;
  responseMessage: string;
  data: CreateProductData;
}

// COMPONENTS TYPE
export interface CreateProductFormProps {
  onClose: () => void;
  onSuccess: () => void;
}

export interface EditProductFormProps {
  productId: string;
  onClose: () => void;
  onSuccess: () => void;
}

export interface ProductTableProps {
  products: Product[];
  handleView: (product: Product) => void;
  handleEdit: (product: Product) => void;
  handleDelete: (product: Product) => void;
  deleteLoading: boolean;
  baseUrl: string;
}
