import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "@shared/components/ui/Input";
import Button from "@shared/components/ui/Button";
import { useCreateTag } from "@tags/hooks/useCreateTag";
import { createTagSchema, type CreateTagFormData } from "@tags/validation";
import type { CreateTagFormProps } from "@tags/types/types";

const CreateTagForm: React.FC<CreateTagFormProps> = ({ onSuccess }) => {
  const { createTag, loading } = useCreateTag();

  const {
    register,
    handleSubmit,
    formState: { errors: formErrors },
    reset,
  } = useForm<CreateTagFormData>({
    resolver: zodResolver(createTagSchema),
  });

  const onSubmit = async (data: CreateTagFormData) => {
    await createTag(data, () => {
      reset();
      onSuccess();
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        id="tagName"
        label="Tag Name"
        placeholder="Enter tag name"
        register={register}
        name="tagName"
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

export default CreateTagForm;
