import React from "react";

interface LoadingSpinnerProps {
  message?: string;
  className?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  message = "Loading...",
  className = "",
}) => {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <div
        className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"
        role="status"
        aria-label="Loading"
      ></div>
      {message && (
        <p className="mt-2 text-gray-600 text-sm font-medium">{message}</p>
      )}
    </div>
  );
};

export default LoadingSpinner;
