import React, { useState } from "react";
import Modal from "@shared/components/layouts/Modal";
import TagTable from "@tags/components/TagTable";
import ViewTag from "@tags/components/ViewTag";
import { useTags } from "@tags/hooks/useTags";
import { useTagById } from "@tags/hooks/useTagById";
import Button from "@shared/components/ui/Button";
import CreateTagForm from "@tags/components/CreateTagForm";
import { useEditTag } from "@tags/hooks/useEditTag";
import { useDeleteTag } from "@tags/hooks/useDeleteTag";
import ConfirmationModal from "@shared/components/layouts/ConfirmationModal";
import EditTagForm from "@tags/components/EditTagForm";
import LoadingSpinner from "@shared/components/layouts/Loading";
import NoDataMessage from "@shared/components/layouts/NoDataMessage";

const Tags: React.FC = () => {
  const { tags, loading, error, refetch: refetchTags } = useTags();
  const [isCreateModalOpen, setCreateModalOpen] = useState(false);
  const [isViewModalOpen, setViewModalOpen] = useState(false);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const {
    tag: selectedTag,
    loading: viewLoading,
    refetch: refetchTagById,
  } = useTagById(selectedId || "");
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

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-black">Tags</h1>
        <Button onClick={() => setCreateModalOpen(true)}>Add Tag</Button>
      </div>

      <div className="card w-full bg-white shadow-xl rounded-xl p-6">
        {loading && <LoadingSpinner message="Fetching tags..." />}
        {error && <div className="text-center text-red-500">{error}</div>}
        {!loading && !error && tags.length === 0 && (
          <NoDataMessage entity="tags" />
        )}
        {!loading && !error && tags.length > 0 && (
          <TagTable
            tags={tags}
            handleView={handleView}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
          />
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
          <LoadingSpinner message="Loading tag details..." />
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
          <LoadingSpinner message="Loading tag details..." />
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
        message={`Are you sure you want to delete this tag? This action cannot be undone.`} // Fixed: Corrected message
        confirmText="Delete"
        loading={deleteLoading}
      />
    </div>
  );
};

export default Tags;
