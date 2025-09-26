import React, { useState, useEffect } from "react";
import ActionButton from "@shared/components/ui/ActionButton";
import viewIcon from "@shared/assets/icons/InfoIcon.svg";
import deleteIcon from "@shared/assets/icons/DeleteIcon.svg";
import Modal from "@shared/components/layouts/Modal";
import ConfirmationModal from "@shared/components/layouts/ConfirmationModal";
import Table from "@shared/components/layouts/Table";
import type { Column } from "@shared/types/types";
import { useDeleteVariantValue } from "@variantType/hooks/useDeleteVariantValue";
import { useVariantValueById } from "@variantType/hooks/useVariantValueById";
import { useVariantValues } from "@variantType/hooks/useVariantValues";
import type {
  VariantValue,
  VariantValueListProps,
} from "@variantType/types/types";
import ViewVariantValue from "@variantType/components/ViewVariantValue";
import EditVariantValueForm from "@variantType/components/EditVariantValueForm";
import editIcon from "@shared/assets/icons/EditIcon.svg";

const VariantValueList: React.FC<VariantValueListProps> = ({ onRefetch }) => {
  const { variantValues, loading, error, refetch: refetchVariantValues } = useVariantValues();
  const [isViewModalOpen, setViewModalOpen] = useState(false);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { variantValue: selectedVariantValue, loading: viewLoading, refetch: refetchVariantValueById } =
    useVariantValueById(selectedId || "");
  const { deleteVariantValue, loading: deleteLoading } =
    useDeleteVariantValue();

  useEffect(() => {
    onRefetch(refetchVariantValues);
  }, [refetchVariantValues]);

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
      await deleteVariantValue(selectedId, "Deleted by admin", () => {
        setDeleteModalOpen(false);
        setSelectedId(null);
        refetchVariantValues();
      });
    }
  };

  const columns: Column<VariantValue>[] = [
    { key: "id", header: "ID" },
    { key: "Variant Name", header: "Variant Name" },
    { key: "Variant Type", header: "Variant Type" },
    {
      key: "actions",
      header: "Actions",
      render: (_, row) => (
        <div className="flex justify-center items-center space-x-2">
          <ActionButton
            iconSrc={viewIcon}
            onClick={() => handleView(row.id)}
            altText="View Variant Value"
          />
          <ActionButton
            iconSrc={editIcon}
            onClick={() => handleEdit(row.id)}
            altText="Edit Variant Value"
          />
          <ActionButton
            iconSrc={deleteIcon}
            onClick={() => handleDelete(row.id)}
            altText="Delete Variant Value"
          />
        </div>
      ),
    },
  ];

  return (
    <div className="w-full bg-white shadow-lg rounded-lg p-6">
      {loading && <div className="text-center text-black">Loading...</div>}
      {error && <div className="text-center text-red-500">{error}</div>}
      {!loading && !error && variantValues.length === 0 && (
        <div className="text-center text-gray-600">
          No variant values found.
        </div>
      )}
      {!loading && !error && variantValues.length > 0 && (
        <Table data={variantValues} columns={columns} />
      )}
      {/* View Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setViewModalOpen(false)}
        title="View Variant Value"
      >
        {viewLoading ? (
          <div className="text-center text-black">Loading...</div>
        ) : (
          selectedVariantValue && (
            <ViewVariantValue variantValue={selectedVariantValue} />
          )
        )}
      </Modal>

      {/* Edit Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setEditModalOpen(false)}
        title="Edit Variant Value"
      >
        {viewLoading ? (
          <div className="text-center text-black">Loading...</div>
        ) : (
          selectedVariantValue && (
            <EditVariantValueForm
              variantName={selectedVariantValue["Variant Name"]}
              variantTypeId={selectedVariantValue["Variant Type Id"]}
              id={selectedId || ""}
              onClose={() => setEditModalOpen(false)}
              onSuccess={() => {
                refetchVariantValueById(); 
                refetchVariantValues(); 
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
        title="Confirm Delete Variant Value"
        message="Are you sure you want to delete this variant value? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        loading={deleteLoading}
      />
    </div>
  );
};

export default VariantValueList;