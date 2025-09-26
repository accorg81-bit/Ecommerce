import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "@shared/components/ui/Input";
import Button from "@shared/components/ui/Button";
import { useCreateVariantType } from "@variantType/hooks/useCreateVariantType";
import {
  createVariantTypeSchema,
  type CreateVariantTypeFormData,
} from "@variantType/validation/validation";
import type { CreateVariantTypeFormProps } from "@variantType/types/types";

const CreateVariantTypeForm: React.FC<CreateVariantTypeFormProps> = ({
  onClose,
  onSuccess,
}) => {
  const { createVariantType, loading } = useCreateVariantType();

  const {
    register,
    handleSubmit,
    formState: { errors: formErrors },
    reset,
  } = useForm<CreateVariantTypeFormData>({
    resolver: zodResolver(createVariantTypeSchema),
  });

  const onSubmit = async (data: CreateVariantTypeFormData) => {
    await createVariantType(data, () => {
      reset();
      onClose();
      onSuccess();
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        id="variantType"
        label="Variant Type"
        placeholder="Enter variant type"
        register={register}
        name="variantType"
        errors={formErrors}
        required
      />
      <div className="flex justify-end space-x-2">
        <Button type="submit" loading={loading}>
          Create
        </Button>
      </div>
    </form>
  );
};

export default CreateVariantTypeForm;
