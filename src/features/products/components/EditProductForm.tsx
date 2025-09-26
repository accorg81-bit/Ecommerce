import React, { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "@shared/components/ui/Input";
import Dropdown from "@shared/components/ui/Dropdown";
import MultiSelectDropdown from "@shared/components/ui/MultiSelectDropdown";
import ToggleButton from "@shared/components/ui/ToggleButton";
import Button from "@shared/components/ui/Button";
import NumberInput from "@shared/components/ui/NumberInput";
import ImageUpload from "@shared/components/ui/ImageUpload";
import { useEditProduct } from "@features/products/hooks/useEditProduct";
import { useProductDetail } from "@features/products/hooks/useProductDetail";
import { useCategories } from "@category/hooks/useCategories";
import { useTags } from "@features/tags/hooks/useTags";
import { useVariantValues } from "@variantType/hooks/useVariantValues";
import {
  createProductSchema,
  type CreateProductFormData,
} from "@features/products/validation";
import type {
  CreateProductData,
  EditProductFormProps,
} from "@features/products/types/types";
import _ from "lodash";

const EditProductForm: React.FC<EditProductFormProps> = ({
  productId,
  onClose,
  onSuccess,
}) => {
  const {
    data: productData,
    loading: fetchLoading,
    error: fetchError,
  } = useProductDetail(productId);
  const { categories, loading: categoriesLoading } = useCategories();
  const { tags, loading: tagsLoading } = useTags();
  const { variantValues, loading: variantValuesLoading } = useVariantValues();
  const { editProduct, loading, error } = useEditProduct();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    setValue,
    getValues,
    reset,
  } = useForm<CreateProductFormData>({
    resolver: zodResolver(createProductSchema),
    defaultValues: {
      title: "",
      bodyHtml: "",
      price: 0,
      sku: "",
      isActive: true,
      stockQuantity: 0,
      categoryId: "",
      tagIds: [],
      productVariants: [{ sku: "", price: 0, variantValueId: "" }],
      productImages: [{ url: "", altText: "", isMain: true }],
    },
  });

  const [variantCount, setVariantCount] = useState(1);
  const [imageCount, setImageCount] = useState(1);
  const [imagePreviews, setImagePreviews] = useState<string[]>([""]);

  useEffect(() => {
    if (productData) {
      const formData: CreateProductFormData = {
        title: productData.product.title,
        bodyHtml: productData.product.bodyHtml,
        price: productData.product.price,
        sku: productData.product.sku,
        isActive: productData.product.isActive,
        stockQuantity: productData.product.stockQuantity,
        categoryId: productData.category.categoryId,
        tagIds: _.map(productData.tags, "tagId"),
        productVariants: productData.productVariants,
        productImages: productData.productImages,
      };
      reset(formData);
      setVariantCount(formData.productVariants.length);
      setImageCount(formData.productImages.length);
      const initialPreviews = formData.productImages.map((img) =>
        img.url.startsWith("http") ? img.url : ""
      );
      setImagePreviews(initialPreviews);
    }
  }, [productData, reset]);

  const addVariant = () => {
    setVariantCount((prev) => prev + 1);
    setValue("productVariants", [
      ...getValues("productVariants"),
      { sku: "", price: 0, variantValueId: "" },
    ]);
  };

  const removeVariant = (index: number) => {
    setVariantCount((prev) => prev - 1);
    setValue(
      "productVariants",
      _.filter(
        getValues("productVariants"),
        (_: unknown, i: number) => i !== index
      )
    );
  };

  const addImage = () => {
    setImageCount((prev) => prev + 1);
    setValue("productImages", [
      ...getValues("productImages"),
      { url: "", altText: "", isMain: false },
    ]);
    setImagePreviews([...imagePreviews, ""]);
  };

  const removeImage = (index: number) => {
    setImageCount((prev) => prev - 1);
    setValue(
      "productImages",
      _.filter(
        getValues("productImages"),
        (_: unknown, i: number) => i !== index
      )
    );
    setImagePreviews(imagePreviews.filter((_, i) => i !== index));
  };

  const handleImageChange = (index?: number, base64?: string) => {
    if (index !== undefined) {
      const newPreviews = [...imagePreviews];
      newPreviews[index] = base64 || "";
      setImagePreviews(newPreviews);
      setValue(`productImages.${index}.url`, base64 || "");
    }
  };

  const onSubmit = async (data: CreateProductFormData) => {
    const payload: CreateProductData = {
      product: {
        title: data.title,
        bodyHtml: data.bodyHtml,
        price: data.price,
        sku: data.sku,
        storeId: sessionStorage.getItem("storeId") || "",
        isActive: data.isActive,
        stockQuantity: data.stockQuantity,
      },
      category: {
        categoryId: data.categoryId,
      },
      tags: _.map(data.tagIds, (tagId) => ({ tagId })),
      productVariants: data.productVariants,
      productImages: data.productImages,
    };
    await editProduct(productId, payload, onSuccess);
  };

  const categoryOptions = _.map(categories, (cat) => ({
    label: cat.Category,
    value: cat.id,
  }));

  const tagOptions = _.map(tags, (tag) => ({
    label: tag.Tag,
    value: tag.id,
  }));

  const variantValueOptions = _.map(variantValues, (vv) => ({
    label: `${vv["Variant Name"]} (${vv["Variant Type"]})`,
    value: vv.id,
  }));

  if (fetchLoading) {
    return (
      <div className="text-center text-gray-600">
        Loading product details...
      </div>
    );
  }

  if (fetchError) {
    return (
      <div className="text-red-500 text-md text-center p-4 bg-red-50 rounded-lg">
        {fetchError}
      </div>
    );
  }

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Product Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            id="title"
            label="Title"
            placeholder="Enter product title"
            register={register}
            name="title"
            errors={errors}
            required
            disabled={loading}
          />
          <Input
            id="bodyHtml"
            label="Description"
            placeholder="Enter product description"
            register={register}
            name="bodyHtml"
            errors={errors}
            required
            disabled={loading}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <NumberInput
            id="price"
            label="Price"
            placeholder="Enter price"
            register={register}
            name="price"
            errors={errors}
            required
            disabled={loading}
          />
          <Input
            id="sku"
            label="SKU"
            placeholder="Enter SKU"
            register={register}
            name="sku"
            errors={errors}
            required
            disabled={loading}
          />
        </div>
        <NumberInput
          id="stockQuantity"
          label="Stock Quantity"
          placeholder="Enter stock quantity"
          register={register}
          name="stockQuantity"
          errors={errors}
          required
          disabled={loading}
        />
        <Controller
          name="isActive"
          control={control}
          render={({ field: { value, onChange } }) => (
            <div className="mb-6">
              <label className="block text-md font-medium text-gray-700 mb-2">
                Status
              </label>
              <ToggleButton
                isActive={value}
                onToggle={onChange}
                activeLabel="Active"
                inactiveLabel="Inactive"
              />
            </div>
          )}
        />

        {/* Category */}
        <Controller
          name="categoryId"
          control={control}
          render={({ field: { value, onChange } }) => (
            <Dropdown
              id="category"
              label="Category"
              options={categoryOptions}
              value={value}
              onChange={onChange}
              placeholder={
                categoriesLoading
                  ? "Loading categories..."
                  : "Select a category"
              }
            />
          )}
        />
        {errors.categoryId && (
          <p className="mt-1 text-sm text-red-500">
            {errors.categoryId.message}
          </p>
        )}

        {/* Tags */}
        <Controller
          name="tagIds"
          control={control}
          render={({ field: { value, onChange } }) => (
            <MultiSelectDropdown
              id="tags"
              label="Tags"
              options={tagOptions}
              values={value}
              onChange={onChange}
              placeholder={tagsLoading ? "Loading tags..." : "Select tags"}
            />
          )}
        />
        {errors.tagIds && (
          <p className="mt-1 text-sm text-red-500">{errors.tagIds.message}</p>
        )}

        {/* Product Variants */}
        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Product Variants
          </h3>
          {_.map(
            getValues("productVariants"),
            (
              _variant: { sku: string; price: number; variantValueId: string },
              index: number
            ) => (
              <div
                key={`variant-${index}`}
                className="bg-white shadow-md p-5 rounded-xl mb-4 hover:bg-gray-50 transition duration-200"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input
                    id={`variant-sku-${index}`}
                    label="Variant SKU"
                    placeholder="Enter variant SKU"
                    register={register}
                    name={`productVariants.${index}.sku`}
                    errors={errors}
                    required
                    disabled={loading}
                  />
                  <NumberInput
                    id={`variant-price-${index}`}
                    label="Variant Price"
                    placeholder="Enter variant price"
                    register={register}
                    name={`productVariants.${index}.price`}
                    errors={errors}
                    required
                    disabled={loading}
                  />
                  <Controller
                    name={`productVariants.${index}.variantValueId`}
                    control={control}
                    render={({ field: { value, onChange } }) => (
                      <Dropdown
                        id={`variant-value-${index}`}
                        label="Variant Value"
                        options={variantValueOptions}
                        value={value}
                        onChange={onChange}
                        placeholder={
                          variantValuesLoading
                            ? "Loading variant values..."
                            : "Select a variant value"
                        }
                      />
                    )}
                  />
                </div>
                {variantCount > 1 && (
                  <Button
                    type="button"
                    onClick={() => removeVariant(index)}
                    className="btn-ghost mt-4 text-red-500 hover:text-red-700"
                    disabled={loading}
                  >
                    Remove Variant
                  </Button>
                )}
              </div>
            )
          )}
          <Button
            type="button"
            onClick={addVariant}
            className="btn-outline mt-4 bg-blue-100 text-blue-600 hover:bg-blue-200"
            disabled={loading}
          >
            Add Variant
          </Button>
        </div>

        {/* Product Images */}
        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Product Images
          </h3>
          {_.map(
            getValues("productImages"),
            (
              _image: { url: string; altText: string; isMain: boolean },
              index: number
            ) => (
              <div
                key={`image-${index}`}
                className="bg-white shadow-md p-5 rounded-xl mb-4 hover:bg-gray-50 transition duration-200"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <ImageUpload
                    index={index}
                    onImageChange={handleImageChange}
                    initialPreview={imagePreviews[index] || ""}
                    idPrefix="productImageUpload"
                  />
                  <Input
                    id={`image-altText-${index}`}
                    label="Alt Text"
                    placeholder="Enter alt text"
                    register={register}
                    name={`productImages.${index}.altText`}
                    errors={errors}
                    required
                    disabled={loading}
                  />
                </div>
                <Controller
                  name={`productImages.${index}.isMain`}
                  control={control}
                  render={({ field: { value, onChange } }) => (
                    <div className="mt-4">
                      <label className="block text-md font-medium text-gray-700 mb-2">
                        Main Image
                      </label>
                      <ToggleButton
                        isActive={value}
                        onToggle={(newValue) => {
                          onChange(newValue);
                          if (newValue) {
                            _.forEach(
                              getValues("productImages"),
                              (_: unknown, i: number) => {
                                if (i !== index) {
                                  setValue(`productImages.${i}.isMain`, false);
                                }
                              }
                            );
                          }
                        }}
                        activeLabel="Main"
                        inactiveLabel="Not Main"
                      />
                    </div>
                  )}
                />
                {imageCount > 1 && (
                  <Button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="btn-ghost mt-4 text-red-500 hover:text-red-700"
                    disabled={loading}
                  >
                    Remove Image
                  </Button>
                )}
              </div>
            )
          )}
          <Button
            type="button"
            onClick={addImage}
            className="btn-outline mt-4 bg-blue-100 text-blue-600 hover:bg-blue-200"
            disabled={loading}
          >
            Add Image
          </Button>
        </div>

        {error && (
          <div className="text-red-500 text-md text-center p-4 bg-red-50 rounded-lg">
            {error}
          </div>
        )}
        <div className="flex justify-end space-x-4">
          <Button
            type="button"
            onClick={onClose}
            className="btn-ghost text-gray-600 hover:text-gray-800"
            disabled={loading}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? "Updating..." : "Update"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default EditProductForm;
