import type { ButtonProps } from "@shared/types/types";
import React from "react";

const Button: React.FC<ButtonProps> = ({
  loading = false,
  className = "",
  children,
  disabled,
  ...props
}) => {
  return (
    <button
      {...props}
      className={`bg-blue-700 text-white font-semibold rounded-md px-5 py-2 text-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-colors duration-200 cursor-pointer ${className} ${
        disabled || loading ? "opacity-50 cursor-not-allowed" : ""
      }`}
      disabled={disabled || loading}
    >
      {loading ? "Loading..." : children}
    </button>
  );
};

export default Button;
