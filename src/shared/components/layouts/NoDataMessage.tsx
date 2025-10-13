import React from "react";

interface NoDataMessageProps {
  entity: string;
  className?: string;
}

const NoDataMessage: React.FC<NoDataMessageProps> = ({
  entity,
  className = "",
}) => {
  return (
    <div
      className={`flex items-center justify-center p-6 bg-gray-50 rounded-lg text-gray-600 text-md font-medium ${className}`}
    >
      <p>No data available for {entity}</p>
    </div>
  );
};

export default NoDataMessage;
