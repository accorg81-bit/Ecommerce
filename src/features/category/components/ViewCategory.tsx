import React, { useRef } from "react";
import type { ViewCategoryProps } from "@features/category/types/types";

const ViewCategory: React.FC<ViewCategoryProps> = ({ category }) => {
  const errorHandled = useRef(false); 
  const baseUrl = import.meta.env.VITE_API_BASE_URL;

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Category Name */}
        <div>
          <label className="block text-sm font-medium text-gray-600">
            Category Name
          </label>
          <p className="mt-1 text-gray-900 font-medium">
            {category.Category || <span className="text-gray-400">N/A</span>}
          </p>
        </div>

        {/* Alt Text */}
        <div>
          <label className="block text-sm font-medium text-gray-600">
            Alt Text
          </label>
          <p className="mt-1 text-gray-900">
            {category["Alt Text"] || <span className="text-gray-400">N/A</span>}
          </p>
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-medium text-gray-600">
            Status
          </label>
          <span
            className={`inline-block mt-1 px-3 py-1 text-xs font-semibold rounded-full ${
              category.Status
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {category.Status ? "Active" : "Inactive"}
          </span>
        </div>

        {/* Image */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-600">
            Image
          </label>
          {category.Url ? (
            <img
              src={`${baseUrl}${category.Url}`} 
              alt={category["Alt Text"] || "Category Image"}
              className="w-40 h-40 object-cover rounded-lg border shadow-md mt-2"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                if (!errorHandled.current) {
                  target.src = "/placeholder-image.jpg"; 
                  target.alt = "Image not available";
                  errorHandled.current = true; 
                }
              }}
            />
          ) : (
            <p className="mt-1 text-gray-400">N/A</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ViewCategory;