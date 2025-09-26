import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "@shared/components/ui/Input";
import Button from "@shared/components/ui/Button";
import ImageUpload from "@shared/components/ui/ImageUpload";
import { useEditCategory } from "@category/hooks/useEditCategory";
import type { CreateCategoryFormData } from "@features/category/validation";
import { createCategorySchema } from "@features/category/validation";
import type { EditCategoryFormProps } from "@features/category/types/types";

const EditCategoryForm: React.FC<EditCategoryFormProps> = ({
  category,
  onClose,
  onSuccess,
  id,
}) => {
  const { editCategory, loading } = useEditCategory();
  const [imageBase64, setImageBase64] = useState<string>(
    category.categoryUrl || ""
  );

  const {
    register,
    handleSubmit,
    formState: { errors: formErrors },
    reset,
    setValue,
  } = useForm<CreateCategoryFormData>({
    resolver: zodResolver(createCategorySchema),
    defaultValues: {
      categoryName: category.categoryName,
      categoryUrl: category.categoryUrl,
      categoryAltText: category.categoryAltText,
    },
  });

  useEffect(() => {
    reset({
      categoryName: category.categoryName,
      categoryUrl: category.categoryUrl,
      categoryAltText: category.categoryAltText,
    });
  }, [category, reset]);

  const handleImageChange = (_index?: number, base64?: string) => {
    setImageBase64(base64 || "");
    setValue("categoryUrl", base64 || "");
  };

  const onSubmit = async (data: CreateCategoryFormData) => {
    await editCategory(id, data, () => {
      reset();
      setImageBase64("");
      onClose();
      onSuccess();
    });
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Category Name */}
        <Input
          id="categoryName"
          label="Category Name"
          placeholder="Enter category name"
          register={register}
          name="categoryName"
          errors={formErrors}
          required
        />

        {/* Image Upload */}
        <ImageUpload
          onImageChange={handleImageChange}
          initialPreview={imageBase64}
          idPrefix="categoryImageUpload"
        />

        {/* Alt Text */}
        <Input
          id="categoryAltText"
          label="Alt Text"
          placeholder="Enter alt text (optional)"
          register={register}
          name="categoryAltText"
          errors={formErrors}
        />

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-2">
          <Button
            type="submit"
            loading={loading}
            className="bg-blue-600 hover:bg-blue-700"
          >
            Update
          </Button>
        </div>
      </form>
    </div>
  );
};

export default EditCategoryForm;
