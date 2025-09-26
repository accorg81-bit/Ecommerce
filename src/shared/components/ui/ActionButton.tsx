import type { ActionButtonProps } from "@shared/types/types";
import React from "react";

const ActionButton: React.FC<ActionButtonProps> = ({
  iconSrc,
  onClick,
  altText,
  className = "",
  disabled = false,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`rounded-full p-2 bg-gray-200 hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-opacity-50 transition-colors duration-200 ${className} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      }`}
      aria-label={altText}
    >
      <img src={iconSrc} alt={altText} className="w-5 h-5" />
    </button>
  );
};

export default ActionButton;
