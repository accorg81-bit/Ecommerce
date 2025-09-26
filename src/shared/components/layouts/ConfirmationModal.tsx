import React from "react";
import Button from "@shared/components/ui/Button";
import Modal from "@shared/components/layouts/Modal";
import type { ConfirmationModalProps } from "@shared/types/types";

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = "Confirm",
  loading = false,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <p className="mb-4 text-gray-700">{message}</p>
      <div className="flex justify-end space-x-2">
        <Button type="button" onClick={onConfirm} loading={loading}>
          {confirmText}
        </Button>
      </div>
    </Modal>
  );
};

export default ConfirmationModal;
