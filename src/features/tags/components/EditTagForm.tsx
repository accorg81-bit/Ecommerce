import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "@shared/components/ui/Input";
import Button from "@shared/components/ui/Button";
import type { EditTagData, EditTagFormProps } from "@tags/types/types";
import { useEditTag } from "@tags/hooks/useEditTag";
import { editTagSchema } from "@tags/validation";

const EditTagForm: React.FC<EditTagFormProps> = ({
  tag,
  onClose,
  onSuccess,
  id,
}) => {
  const { editTag, loading } = useEditTag();

  const {
    register,
    handleSubmit,
    formState: { errors: formErrors },
    reset,
  } = useForm<EditTagData>({
    resolver: zodResolver(editTagSchema),
    defaultValues: {
      tagName: tag.tagName,
    },
  });

  useEffect(() => {
    reset({
      tagName: tag.tagName,
    });
  }, [tag, reset]);

  const onSubmit = async (data: EditTagData) => {
    await editTag(id, data, () => {
      reset();
      onClose();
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
          Update
        </Button>
      </div>
    </form>
  );
};

export default EditTagForm;