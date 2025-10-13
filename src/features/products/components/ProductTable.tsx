import React from "react";
import ActionButton from "@shared/components/ui/ActionButton";
import Table from "@shared/components/layouts/Table";
import viewIcon from "@shared/assets/icons/InfoIcon.svg";
import editIcon from "@shared/assets/icons/EditIcon.svg";
import deleteIcon from "@shared/assets/icons/DeleteIcon.svg";
import _ from "lodash";
import type { Product, ProductTableProps } from "@products/types/types";
import type { Column } from "@shared/types/types";

const ProductTable: React.FC<ProductTableProps> = ({
  products,
  handleView,
  handleEdit,
  handleDelete,
  deleteLoading,
  baseUrl,
}) => {
  const columns: Column<Product>[] = _.map(
    [
      {
        key: "Url",
        header: "Image",
        render: (value: string | null, row: Product) => {
          const errorHandled = React.useRef(false);

          return value ? (
            <div className="flex justify-center items-center">
              <img
                src={`${baseUrl}${value}`}
                alt={row["Alt Text"] || "No Alt text"}
                className="w-16 h-16 object-cover rounded-lg shadow-md"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  if (!errorHandled.current) {
                    target.src = "/placeholder-image.jpg";
                    target.alt = "Image not available";
                    errorHandled.current = true;
                  }
                }}
              />
            </div>
          ) : (
            row["Alt Text"] || "N/A"
          );
        },
      },
      { key: "Product", header: "Product Name" },
      { key: "Category", header: "Category" },
      {
        key: "Price",
        header: "Price",
        render: (value: number) => `$${value.toFixed(2)}`,
      },
      { key: "Remaining Stock", header: "Stock" },
      {
        key: "actions",
        header: "Actions",
        render: (_: unknown, row: Product) => (
          <div className="flex justify-center items-center space-x-2">
            <ActionButton
              iconSrc={viewIcon}
              onClick={() => handleView(row)}
              altText="View Product"
              className="hover:bg-gray-100 rounded-full p-2 transition"
            />
            <ActionButton
              iconSrc={editIcon}
              onClick={() => handleEdit(row)}
              altText="Edit Product"
              className="hover:bg-gray-100 rounded-full p-2 transition"
            />
            <ActionButton
              iconSrc={deleteIcon}
              onClick={() => handleDelete(row)}
              altText="Delete Product"
              className="hover:bg-red-100 rounded-full p-2 transition"
              disabled={deleteLoading}
            />
          </div>
        ),
      },
    ],
    (column) => column
  );

  return (
    <div className="overflow-x-auto">
      <Table
        data={products}
        columns={columns}
        className="min-w-full divide-y divide-gray-200"
      />
    </div>
  );
};

export default ProductTable;
