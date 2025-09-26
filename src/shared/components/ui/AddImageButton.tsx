import React from "react";

interface AddImageButtonProps {
  onAddImage: () => void; // Callback to add a new image
  disabled?: boolean; // Optional prop to disable the button
  className?: string; // Optional custom className for styling
}

const AddImageButton: React.FC<AddImageButtonProps> = ({
  onAddImage,
  disabled = false,
  className = "",
}) => {
  // SVG for the plus (+) icon
  const plusIcon = (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-gray-600"
    >
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  );

  return (
    <div
      className={`border-2 border-dashed border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:border-gray-400 transition ${className} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      }`}
      onClick={!disabled ? onAddImage : undefined}
    >
      {plusIcon}
    </div>
  );
};

export default AddImageButton;
