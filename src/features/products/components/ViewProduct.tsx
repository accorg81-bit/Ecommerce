import React from "react";
import type { ViewProductProps } from "@products/types/types";

const ViewProduct: React.FC<ViewProductProps> = ({ product }) => {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-black">
          Product Name
        </label>
        <p className="mt-1 text-black">{product.Product}</p>
      </div>
      <div>
        <label className="block text-sm font-medium text-black">Category</label>
        <p className="mt-1 text-black">{product.Category}</p>
      </div>
      <div>
        <label className="block text-sm font-medium text-black">Price</label>
        <p className="mt-1 text-black">${product.Price.toFixed(2)}</p>
      </div>
      <div>
        <label className="block text-sm font-medium text-black">
          Remaining Stock
        </label>
        <p className="mt-1 text-black">{product["Remaining Stock"]}</p>
      </div>
      <div>
        <label className="block text-sm font-medium text-black">URL</label>
        <p className="mt-1 text-black break-all">{product.Url}</p>
      </div>
      <div>
        <label className="block text-sm font-medium text-black">Alt Text</label>
        <p className="mt-1 text-black">{product["Alt Text"] || "N/A"}</p>
      </div>
      <div>
        <label className="block text-sm font-medium text-black">Image</label>
        {product.Url ? (
          <img
            src={product.Url}
            alt={product["Alt Text"] || "Product Image"}
            className="w-32 h-32 object-cover rounded mt-2"
          />
        ) : (
          <p className="mt-1 text-black">N/A</p>
        )}
      </div>
    </div>
  );
};

export default ViewProduct;
