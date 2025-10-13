export interface Tag {
  id: string;
  Tag: string;
}

export interface TagResponse {
  responseCode: string;
  responseMessage: string;
  datas: Tag[];
}

export interface TagDetailResponse {
  responseCode: string;
  responseMessage: string;
  data: {
    id: string;
    tag: string;
  };
}

export interface CreateTagData {
  tagName: string;
}

export interface CreateTagResponse {
  responseCode: string;
  responseMessage: string;
  data?: Tag;
  errors?: string[];
}

export interface EditTagData {
  tagName: string;
}

export interface EditTagResponse {
  responseCode: string;
  responseMessage: string;
  data?: Tag;
  errors?: string[];
}

export interface DeleteTagResponse {
  responseCode: string;
  responseMessage: string;
  errors?: string[];
}

export interface ViewTagProps {
  tags: TagDetailResponse["data"];
}

// COMPONENTS TYPE
export interface CreateTagFormProps {
  onClose: () => void;
  onSuccess: () => void;
}

export interface EditTagFormProps {
  tag: EditTagData;
  onClose: () => void;
  onSuccess: () => void;
  id: string;
}

export interface TagTableProps {
  tags: Tag[];
  handleView: (id: string) => void;
  handleEdit: (id: string) => void;
  handleDelete: (id: string) => void;
}
