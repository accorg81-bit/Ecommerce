import React, { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Dropdown from "@shared/components/ui/Dropdown";
import Input from "@shared/components/ui/Input";
import Button from "@shared/components/ui/Button";
import { useEditVariantValue } from "@variantType/hooks/useEditVariantValue";
import { useVariantTypes } from "@variantType/hooks/useVariantTypes";
import {
  editVariantValueSchema,
  type EditVariantValueFormData,
} from "@variantType/validation/validation";
import type { EditVariantValueFormProps } from "@variantType/types/types";

const EditVariantValueForm: React.FC<EditVariantValueFormProps> = ({
  variantName,
  variantTypeId,
  id,
  onClose,
  onSuccess,
}) => {
  const { editVariantValue, loading } = useEditVariantValue();
  const { variantTypes } = useVariantTypes();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors: formErrors },
    reset,
  } = useForm<EditVariantValueFormData>({
    resolver: zodResolver(editVariantValueSchema),
    defaultValues: {
      variantName,
      variantTypeId,
    },
  });

  useEffect(() => {
    reset({
      variantName,
      variantTypeId,
    });
  }, [variantName, variantTypeId, reset]);

  const onSubmit = async (data: EditVariantValueFormData) => {
    await editVariantValue(id, data, () => {
      reset();
      onClose();
      onSuccess();
    });
  };

  const variantTypeOptions = variantTypes.map((type) => ({
    label: type["Variant Type"],
    value: type.id,
  }));

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Input
          id="variantName"
          label="Variant Name"
          placeholder="Enter variant name"
          register={register}
          name="variantName"
          errors={formErrors}
          required
        />
        <div>
          <Controller
            name="variantTypeId"
            control={control}
            rules={{ required: "Variant Type is required" }}
            render={({ field: { onChange, value } }) => (
              <Dropdown
                id="variantType"
                label="Variant Type"
                options={variantTypeOptions}
                value={value}
                onChange={onChange}
                placeholder="Select a variant type"
              />
            )}
          />
          {formErrors.variantTypeId && (
            <p className="mt-1 text-sm text-red-500">
              {formErrors.variantTypeId.message}
            </p>
          )}
        </div>
        <div className="flex justify-end space-x-2">
          <Button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Updating..." : "Update"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default EditVariantValueForm;
