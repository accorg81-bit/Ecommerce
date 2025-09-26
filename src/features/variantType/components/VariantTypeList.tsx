import React, { useState, useEffect } from "react";
import ActionButton from "@shared/components/ui/ActionButton";
import viewIcon from "@shared/assets/icons/InfoIcon.svg";
import editIcon from "@shared/assets/icons/EditIcon.svg";
import deleteIcon from "@shared/assets/icons/DeleteIcon.svg";
import Modal from "@shared/components/layouts/Modal";
import ConfirmationModal from "@shared/components/layouts/ConfirmationModal";
import Table from "@shared/components/layouts/Table";
import type { Column } from "@shared/types/types";
import { useDeleteVariantType } from "@variantType/hooks/useDeleteVariantType";
import { useVariantTypeById } from "@variantType/hooks/useVariantTypeById";
import { useVariantTypes } from "@variantType/hooks/useVariantTypes";
import type { VariantType, VariantTypeListProps } from "@variantType/types/types";
import EditVariantTypeForm from "@variantType/components/EditVariantTypeForm";
import ViewVariantType from "@variantType/components/ViewVariantType";

const VariantTypeList: React.FC<VariantTypeListProps> = ({ onRefetch }) => {
  const { variantTypes, loading, error, refetch: refetchVariantTypes } = useVariantTypes();
  const [isViewModalOpen, setViewModalOpen] = useState(false);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { variantType: selectedVariantType, loading: viewLoading, refetch: refetchVariantTypeById } =
    useVariantTypeById(selectedId || "");
  const { deleteVariantType, loading: deleteLoading } = useDeleteVariantType();

  useEffect(() => {
    onRefetch(refetchVariantTypes);
  }, [refetchVariantTypes]);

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
      await deleteVariantType(selectedId, "Deleted by admin", () => {
        setDeleteModalOpen(false);
        setSelectedId(null);
        refetchVariantTypes();
      });
    }
  };

  const columns: Column<VariantType>[] = [
    { key: "id", header: "ID" },
    { key: "Variant Type", header: "Variant Type" },
    {
      key: "actions",
      header: "Actions",
      render: (_, row) => (
        <div className="flex justify-center items-center space-x-2">
          <ActionButton
            iconSrc={viewIcon}
            onClick={() => handleView(row.id)}
            altText="View Variant Type"
          />
          <ActionButton
            iconSrc={editIcon}
            onClick={() => handleEdit(row.id)}
            altText="Edit Variant Type"
          />
          <ActionButton
            iconSrc={deleteIcon}
            onClick={() => handleDelete(row.id)}
            altText="Delete Variant Type"
          />
        </div>
      ),
    },
  ];

  return (
    <div className="w-full bg-white shadow-lg rounded-lg p-6">
      {loading && <div className="text-center text-black">Loading...</div>}
      {error && <div className="text-center text-red-500">{error}</div>}
      {!loading && !error && variantTypes.length === 0 && (
        <div className="text-center text-gray-600">No variant types found.</div>
      )}
      {!loading && !error && variantTypes.length > 0 && (
        <Table data={variantTypes} columns={columns} />
      )}
      {/* View Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setViewModalOpen(false)}
        title="View Variant Type"
      >
        {viewLoading ? (
          <div className="text-center text-black">Loading...</div>
        ) : (
          selectedVariantType && (
            <ViewVariantType variantType={selectedVariantType} />
          )
        )}
      </Modal>

      {/* Edit Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setEditModalOpen(false)}
        title="Edit Variant Type"
      >
        {viewLoading ? (
          <div className="text-center text-black">Loading...</div>
        ) : (
          selectedVariantType && (
            <EditVariantTypeForm
              variantType={selectedVariantType["Variant Type"]}
              id={selectedId || ""}
              onClose={() => setEditModalOpen(false)}
              onSuccess={() => {
                refetchVariantTypeById(); // Refetch the specific variant type
                refetchVariantTypes(); // Refresh the list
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
        title="Confirm Delete Variant Type"
        message="Are you sure you want to delete this variant type? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        loading={deleteLoading}
      />
    </div>
  );
};

export default VariantTypeList;