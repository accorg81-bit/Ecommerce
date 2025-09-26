import React from "react";
import imgClose from "@shared/assets/icons/CloseIcon.svg";
import type { ModalProps } from "@shared/types/types";

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  className = "",
}) => {
  if (!isOpen) return null;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal modal-open" onMouseUp={handleOverlayClick}>
      <div
        className={`modal-box bg-white rounded-xl shadow-2xl p-6 ${className}`}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-black">{title}</h2>
          <button
            onClick={onClose}
            className="w-5 h-5"
            aria-label="Close modal"
          >
            <img src={imgClose} alt="Close" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

export default Modal;
