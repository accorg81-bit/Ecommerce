import type { ImageUploadProps } from "@shared/types/types";
import React, { useState, useCallback } from "react";

const ImageUpload: React.FC<ImageUploadProps> = ({
  index = 0,
  onImageChange,
  initialPreview = "",
  idPrefix = "imageUpload",
}) => {
  const [preview, setPreview] = useState<string>(initialPreview);

  const handleImageChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64 = reader.result as string;
          setPreview(base64);
          onImageChange(index, base64);
        };
        reader.readAsDataURL(file);
      }
    },
    [index, onImageChange]
  );

  const inputId = `${idPrefix}-${index}`;

  return (
    <div className="form-control">
      <label className="block mb-2 text-gray-700 font-medium text-sm">
        Upload Image
      </label>
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:border-gray-400 transition">
        <input
          type="file"
          accept="image/*"
          className="hidden"
          id={inputId}
          onChange={handleImageChange}
        />
        {!preview && (
          <label
            htmlFor={inputId}
            className="text-sm text-gray-600 cursor-pointer"
          >
            Click to upload or drag & drop
          </label>
        )}
        {preview && (
          <div className="mt-3 flex justify-center">
            <img
              src={preview}
              alt="Preview"
              className="w-24 h-24 object-cover rounded-lg shadow-md border"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUpload;
