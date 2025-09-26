import type { ToggleButtonProps } from "@shared/types/types";
import React from "react";

const ToggleButton: React.FC<ToggleButtonProps> = ({
  isActive,
  onToggle,
  activeLabel = "Active",
  inactiveLabel = "Inactive",
}) => {
  return (
    <div className="flex items-center space-x-1">
      <span className="text-md font-medium text-gray-700">
        {isActive ? activeLabel : inactiveLabel}
      </span>
      <div
        onClick={() => onToggle(!isActive)}
        className={`relative w-12 h-6 flex items-center rounded-full p-0.5 cursor-pointer transition-colors duration-200 ${
          isActive ? "bg-blue-600" : "bg-gray-300"
        }`}
      >
        <div
          className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform duration-200 ${
            isActive ? "translate-x-6" : "translate-x-0"
          }`}
        ></div>
      </div>
    </div>
  );
};

export default ToggleButton;
