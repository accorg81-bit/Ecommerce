import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "@shared/components/layouts/Sidebar";
import TopBar from "@shared/components/layouts/TopBar";

const AppLayout: React.FC = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />

      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-opacity-50 z-20"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      <div className="flex-1 flex flex-col">
        <TopBar onToggleSidebar={() => setSidebarOpen(!isSidebarOpen)} />
        <main className="p-4 md:p-8 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
