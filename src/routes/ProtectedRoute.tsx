import React from "react";
import { Outlet, Navigate } from "react-router-dom";
import { RouterPath } from "@routes/RouterPath";

const ProtectedRoute: React.FC = () => {
  const token = sessionStorage.getItem("token");
  return token ? <Outlet /> : <Navigate to={RouterPath.LOGIN} replace />;
};

export default ProtectedRoute;
