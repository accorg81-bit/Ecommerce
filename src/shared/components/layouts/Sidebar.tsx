import React from "react";
import { NavLink } from "react-router-dom";
import logo from "@features/auth/assets/deliveryIcon.jpg";
import { sidebarItems } from "@shared/static/sidebarItems";
import Button from "@shared/components/ui/Button";
import type { SidebarProps } from "@shared/types/types";

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const handleLogout = () => {
    sessionStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-30 w-64 bg-white border-r border-gray-200 transform ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      } transition-transform duration-300 ease-in-out flex flex-col`}
    >
      {/* Header with Logo */}
      <div className="p-4 flex items-center justify-between border-b border-gray-200">
        <img src={logo} alt="Logistics Logo" className="h-6" />
        <button onClick={onClose} className="text-gray-600">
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
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {sidebarItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center p-2 rounded-lg text-gray-700 hover:bg-gray-100 ${
                isActive ? "bg-gray-100 font-semibold" : "font-medium"
              }`
            }
            onClick={onClose}
          >
            <img src={item.icon} alt={item.name} className="w-5 h-5 mr-3" />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-gray-200">
        <Button className="w-full" onClick={handleLogout}>
          Logout
        </Button>
      </div>
    </aside>
  );
};

export default Sidebar;
