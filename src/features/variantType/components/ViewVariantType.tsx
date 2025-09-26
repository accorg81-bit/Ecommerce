import React from "react";
import type { ViewVariantTypeProps } from "@variantType/types/types";

const ViewVariantType: React.FC<ViewVariantTypeProps> = ({ variantType }) => {
  return (
    <div className="max-w-md mx-auto p-6 space-y-4">
      <div className="flex justify-between items-center">
        <span className="text-md font-medium text-gray-500">ID</span>
        <span className="text-md font-semibold text-gray-800">
          {variantType.id}
        </span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-md font-medium text-gray-500">Variant Type</span>
        <span className="text-md font-semibold text-gray-800">
          {variantType["Variant Type"]}
        </span>
      </div>
    </div>
  );
};

export default ViewVariantType;
