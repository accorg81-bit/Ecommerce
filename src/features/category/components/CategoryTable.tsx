import React, { useRef } from "react";
import type { Category, CategoryTableProps } from "@features/category/types/types";
import type { Column } from "@shared/types/types";
import Table from "@shared/components/layouts/Table";
import ActionButton from "@shared/components/ui/ActionButton";
import viewIcon from "@shared/assets/icons/InfoIcon.svg";
import editIcon from "@shared/assets/icons/EditIcon.svg";
import deleteIcon from "@shared/assets/icons/DeleteIcon.svg";

const CategoryTable: React.FC<CategoryTableProps> = ({
  categories,
  handleView,
  handleEdit,
  handleDelete,
}) => {
  
  const baseUrl = import.meta.env.VITE_API_BASE_URL;

  const columns: Column<Category>[] = [
    {
      key: "Url",
      header: "Image",
      render: (value: string | null, row: Category) => {
        const errorHandled = useRef(false); 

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
          <span className="text-gray-400">N/A</span>
        );
      },
    },
    { key: "Category", header: "Category Name" },
    {
      key: "actions",
      header: "Actions",
      render: (_, row) => (
        <div className="flex justify-center items-center space-x-2">
          <ActionButton
            iconSrc={viewIcon}
            onClick={() => handleView(row.id)}
            altText="View Category"
          />
          <ActionButton
            iconSrc={editIcon}
            onClick={() => handleEdit(row.id)}
            altText="Edit Category"
          />
          <ActionButton
            iconSrc={deleteIcon}
            onClick={() => handleDelete(row.id)}
            altText="Delete Category"
          />
        </div>
      ),
    },
  ];

  return <Table data={categories} columns={columns} />;
};

export default CategoryTable;