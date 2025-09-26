import type { TopBarProps } from "@shared/types/types";
import React from "react";

const TopBar: React.FC<TopBarProps> = ({ onToggleSidebar }) => {
  return (
    <header className="bg-white border-b border-gray-200 p-4 flex items-center justify-between">
      {/* Hamburger always visible */}
      <button onClick={onToggleSidebar} className="text-gray-600">
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      {/* Other top bar content */}
      <div className="flex items-center space-x-4">
        <a className="link link-hover text-gray-600">Settings</a>
        <a className="link link-hover text-gray-600">Profile</a>
      </div>
    </header>
  );
};

export default TopBar;
