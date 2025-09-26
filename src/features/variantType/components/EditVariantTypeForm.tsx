import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEditVariantType } from "@variantType/hooks/useEditVariantType";
import {
  editVariantTypeSchema,
  type EditVariantTypeFormData,
} from "@variantType/validation/validation";
import Button from "@shared/components/ui/Button";
import Input from "@shared/components/ui/Input";
import type { EditVariantTypeFormProps } from "@variantType/types/types";

const EditVariantTypeForm: React.FC<EditVariantTypeFormProps> = ({
  variantType,
  id,
  onClose,
  onSuccess,
}) => {
  const { editVariantType, loading } = useEditVariantType();

  const {
    register,
    handleSubmit,
    formState: { errors: formErrors },
    reset,
  } = useForm<EditVariantTypeFormData>({
    resolver: zodResolver(editVariantTypeSchema),
    defaultValues: {
      variantType,
    },
  });

  useEffect(() => {
    reset({ variantType });
  }, [variantType, reset]);

  const onSubmit = async (data: EditVariantTypeFormData) => {
    await editVariantType(id, data, () => {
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
          Update
        </Button>
      </div>
    </form>
  );
};

export default EditVariantTypeForm;
