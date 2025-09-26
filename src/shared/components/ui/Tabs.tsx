import type { TabsProps } from "@shared/types/types";
import React from "react";

const Tabs: React.FC<TabsProps> = ({ tabs, className = "" }) => {
  return (
    <div className={`flex space-x-4 border-b border-gray-300 ${className}`}>
      {tabs.map((tab, index) => (
        <button
          key={index}
          onClick={tab.onClick}
          className={`px-4 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer ${
            tab.active ? "text-black" : "text-gray-500 hover:text-gray-700"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default Tabs;
