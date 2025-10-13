import React from "react";
import ActionButton from "@shared/components/ui/ActionButton";
import Table from "@shared/components/layouts/Table";
import viewIcon from "@shared/assets/icons/InfoIcon.svg";
import editIcon from "@shared/assets/icons/EditIcon.svg";
import deleteIcon from "@shared/assets/icons/DeleteIcon.svg";
import type { Column } from "@shared/types/types";
import type { Tag, TagTableProps } from "@tags/types/types";

const TagTable: React.FC<TagTableProps> = ({
  tags,
  handleView,
  handleEdit,
  handleDelete,
}) => {
  const columns: Column<Tag>[] = [
    { key: "id", header: "ID" },
    { key: "Tag", header: "Tag Name" },
    {
      key: "actions",
      header: "Actions",
      render: (_, row) => (
        <div className="flex justify-center items-center space-x-2">
          <ActionButton
            iconSrc={viewIcon}
            onClick={() => handleView(row.id)}
            altText="View Tag"
          />
          <ActionButton
            iconSrc={editIcon}
            onClick={() => handleEdit(row.id)}
            altText="Edit Tag"
          />
          <ActionButton
            iconSrc={deleteIcon}
            onClick={() => handleDelete(row.id)}
            altText="Delete Tag"
          />
        </div>
      ),
    },
  ];

  return (
    <div className="overflow-x-auto">
      <Table
        data={tags}
        columns={columns}
        className="min-w-full divide-y divide-gray-200"
      />
    </div>
  );
};

export default TagTable;
