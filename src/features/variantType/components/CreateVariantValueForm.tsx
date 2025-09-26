import React from "react";
import { useForm, Controller } from "react-hook-form";
import Dropdown from "@shared/components/ui/Dropdown";
import Input from "@shared/components/ui/Input";
import Button from "@shared/components/ui/Button";
import { useCreateVariantValue } from "@variantType/hooks/useCreateVariantValue";
import { useVariantTypes } from "@variantType/hooks/useVariantTypes";
import type {
  CreateVariantValueData,
  CreateVariantValueFormProps,
} from "@variantType/types/types";

const CreateVariantValueForm: React.FC<CreateVariantValueFormProps> = ({
  onSuccess,
}) => {
  const { variantTypes, loading: typesLoading } = useVariantTypes();
  const { createVariantValue, loading, error } = useCreateVariantValue();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<CreateVariantValueData>({
    defaultValues: {
      variantName: "",
      variantTypeId: "",
    },
  });

  const onSubmit = async (data: CreateVariantValueData) => {
    await createVariantValue(data, onSuccess);
  };

  const variantTypeOptions = variantTypes.map((type) => ({
    label: type["Variant Type"],
    value: type.id,
  }));

  return (
    <div className="">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Input
          id="variantName"
          label="Variant Name"
          placeholder="Enter variant name"
          register={register}
          name="variantName"
          errors={errors}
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
                placeholder={
                  typesLoading
                    ? "Loading variant types..."
                    : "Select a variant type"
                }
              />
            )}
          />
          {errors.variantTypeId && (
            <p className="mt-1 text-sm text-red-500">
              {errors.variantTypeId.message}
            </p>
          )}
        </div>
        {error && (
          <div className="text-red-500 text-md text-center">{error}</div>
        )}
        <div className="flex justify-end space-x-2">
          <Button
            type="submit"
            className="btn-primary"
            disabled={loading || typesLoading}
          >
            {loading ? "Creating..." : "Create"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CreateVariantValueForm;
