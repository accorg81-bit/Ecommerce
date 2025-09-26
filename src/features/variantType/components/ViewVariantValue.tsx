import React from "react";
import type { ViewVariantValueProps } from "@variantType/types/types";

const ViewVariantValue: React.FC<ViewVariantValueProps> = ({
  variantValue,
}) => {
  return (
    <div className="max-w-md mx-auto p-6 space-y-4">
      <div className="flex justify-between items-center">
        <span className="text-md font-medium text-gray-500">ID</span>
        <span className="text-md font-semibold text-gray-800">
          {variantValue.id}
        </span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-md font-medium text-gray-500">Variant Name</span>
        <span className="text-md font-semibold text-gray-800">
          {variantValue["Variant Name"]}
        </span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-md font-medium text-gray-500">Variant Type</span>
        <span className="text-md font-semibold text-gray-800">
          {variantValue["Variant Type"]}
        </span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-md font-medium text-gray-500">
          Variant Type ID
        </span>
        <span className="text-md font-semibold text-gray-800">
          {variantValue["Variant Type Id"]}
        </span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-md font-medium text-gray-500">
          Variant Name ID
        </span>
        <span className="text-md font-semibold text-gray-800">
          {variantValue["Variant Name Id"]}
        </span>
      </div>
    </div>
  );
};

export default ViewVariantValue;
