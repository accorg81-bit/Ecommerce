import React from "react";
import type { ViewTagProps } from "@tags/types/types";

const ViewTag: React.FC<ViewTagProps> = ({ tags }) => {
  return (
    <div className="max-w-md mx-auto p-6 space-y-4">
      <div className="flex justify-between items-center">
        <span className="text-md font-medium text-gray-500">ID</span>
        <span className="text-md font-semibold text-gray-800">{tags.id}</span>
      </div>

      <div className="flex justify-between items-center">
        <span className="text-md font-medium text-gray-500">Tag Name</span>
        <span className="text-md font-semibold text-gray-800">{tags.tag}</span>
      </div>
    </div>
  );
};

export default ViewTag;
