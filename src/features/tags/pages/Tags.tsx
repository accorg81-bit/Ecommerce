import React, { useState } from "react";
import ActionButton from "@shared/components/ui/ActionButton";
import viewIcon from "@shared/assets/icons/InfoIcon.svg";
import deleteIcon from "@shared/assets/icons/DeleteIcon.svg";
import editIcon from "@shared/assets/icons/EditIcon.svg";
import Modal from "@shared/components/layouts/Modal";
import Table from "@shared/components/layouts/Table";
import type { Column } from "@shared/types/types";
import ViewTag from "@tags/components/ViewTag";
import { useTags } from "@tags/hooks/useTags";
import type { Tag } from "@tags/types/types";
import { useTagById } from "@tags/hooks/useTagById";
import Button from "@shared/components/ui/Button";
import CreateTagForm from "@tags/components/CreateTagForm";
import { useEditTag } from "@tags/hooks/useEditTag";
import { useDeleteTag } from "@tags/hooks/useDeleteTag";
import ConfirmationModal from "@shared/components/layouts/ConfirmationModal";
import EditTagForm from "@tags/components/EditTagForm";

const Tags: React.FC = () => {
  const { tags, loading, error, refetch: refetchTags } = useTags();
  const [isCreateModalOpen, setCreateModalOpen] = useState(false);
  const [isViewModalOpen, setViewModalOpen] = useState(false);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { tag: selectedTag, loading: viewLoading, refetch: refetchTagById } = useTagById(
    selectedId || ""
  );
  useEditTag(); 
  const { deleteTag, loading: deleteLoading } = useDeleteTag();

  const handleView = (id: string) => {
    setSelectedId(id);
    setViewModalOpen(true);
  };

  const handleEdit = (id: string) => {
    setSelectedId(id);
    setEditModalOpen(true);
  };

  const handleDelete = (id: string) => {
    setSelectedId(id);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (selectedId) {
      await deleteTag(selectedId, "Deleted by admin", () => {
        setDeleteModalOpen(false);
        setSelectedId(null);
        refetchTags();
      });
    }
  };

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
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-black">Tags</h1>
        <Button onClick={() => setCreateModalOpen(true)}>Add Tag</Button>
      </div>

      <div className="card w-full bg-white shadow-xl rounded-xl p-6">
        {loading && <div className="text-center">Loading...</div>}
        {error && <div className="text-center text-red-500">{error}</div>}
        {!loading && !error && tags.length === 0 && (
          <div className="text-center text-gray-600">No tags found.</div>
        )}
        {!loading && !error && tags.length > 0 && (
          <Table data={tags} columns={columns} />
        )}
      </div>

      {/* Create Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setCreateModalOpen(false)}
        title="Create New Tag"
      >
        <CreateTagForm
          onClose={() => setCreateModalOpen(false)}
          onSuccess={() => refetchTags()}
        />
      </Modal>

      {/* View Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setViewModalOpen(false)}
        title="Tag Details"
      >
        {viewLoading ? (
          <div className="text-center">Loading...</div>
        ) : (
          selectedTag && <ViewTag tags={selectedTag} />
        )}
      </Modal>

      {/* Edit Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setEditModalOpen(false)}
        title="Edit Tag"
      >
        {viewLoading ? (
          <div className="text-center">Loading...</div>
        ) : (
          selectedTag && (
            <EditTagForm
              tag={{ tagName: selectedTag.tag }}
              id={selectedId || ""}
              onClose={() => setEditModalOpen(false)}
              onSuccess={() => {
                refetchTagById(); 
                refetchTags(); 
              }}
            />
          )
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        title="Confirm Delete"
        message="Are you sure you want to refresh this tag? This action cannot be undone."
        confirmText="Delete"
        loading={deleteLoading}
      />
    </div>
  );
};

export default Tags;