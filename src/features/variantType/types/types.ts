export interface VariantType {
  id: string;
  "Variant Type": string;
}

export interface VariantTypeResponse {
  responseCode: string;
  responseMessage: string;
  datas: VariantType[];
}

export interface VariantTypeDetailResponse {
  responseCode: string;
  responseMessage: string;
  data: {
    id: string;
    "Variant Type": string;
  };
}

export interface CreateVariantTypeData {
  variantType: string;
}

export interface CreateVariantTypeResponse {
  responseCode: string;
  responseMessage: string;
  data?: VariantType;
  errors?: string[];
}

export interface EditVariantTypeData {
  variantType: string;
}

export interface EditVariantTypeResponse {
  responseCode: string;
  responseMessage: string;
  data?: VariantType;
  errors?: string[];
}

export interface DeleteVariantTypeResponse {
  responseCode: string;
  responseMessage: string;
  errors?: string[];
}

export interface VariantValue {
  id: string;
  "Variant Name": string;
  "Variant Type": string;
}

export interface VariantValueResponse {
  responseCode: string;
  responseMessage: string;
  datas: VariantValue[];
}

export interface VariantValueDetailResponse {
  responseCode: string;
  responseMessage: string;
  data: {
    id: string;
    "Variant Type": string;
    "Variant Type Id": string;
    "Variant Name": string;
    "Variant Name Id": string;
  };
}

export interface DeleteVariantValueResponse {
  responseCode: string;
  responseMessage: string;
  errors?: string[];
}

export interface CreateVariantValueData {
  variantTypeId: string;
  variantName: string;
}

export interface CreateVariantValueResponse {
  responseCode: string;
  responseMessage: string;
  data?: VariantValue;
  errors?: string[];
}

export interface EditVariantValueData {
  variantTypeId: string;
  variantName: string;
}

export interface EditVariantValueResponse {
  responseCode: string;
  responseMessage: string;
  data?: VariantValue;
  errors?: string[];
}

export interface ViewVariantTypeProps {
  variantType: VariantTypeDetailResponse["data"];
}

export interface ViewVariantValueProps {
  variantValue: VariantValueDetailResponse["data"];
}

// COMPONENTS TYPE
export interface CreateVariantTypeFormProps {
  onClose: () => void;
  onSuccess: () => void;
}

export interface CreateVariantValueFormProps {
  onClose: () => void;
  onSuccess: () => void;
}

export interface EditVariantTypeFormProps {
  variantType: string;
  id: string;
  onClose: () => void;
  onSuccess: () => void;
}

export interface EditVariantValueFormProps {
  variantName: string;
  variantTypeId: string;
  id: string;
  onClose: () => void;
  onSuccess: () => void;
}

export interface VariantTypeListProps {
  onRefetch: (refetch: () => void) => void;
}

export interface VariantValueListProps {
  onRefetch: (refetch: () => void) => void;
}
