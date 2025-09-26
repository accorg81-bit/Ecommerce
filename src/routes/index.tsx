import { createBrowserRouter } from "react-router-dom";
import AppLayout from "@routes/AppLayout";
import ProtectedRoute from "@routes/ProtectedRoute";
import Login from "@features/auth/pages/Login";
import Register from "@features/auth/pages/Signup";
import { RouterPath } from "@routes/RouterPath";
import Dashboard from "@features/dashboard/page/Dashboard";
import Categories from "@features/category/pages/Categories";
import Tags from "@features/tags/pages/Tags";
import Products from "@features/products/pages/Products";
import VariantTypes from "@features/variantType/pages/VariantTypes";

const router = createBrowserRouter([
  {
    path: RouterPath.LOGIN,
    element: <Login />,
  },
  {
    path: RouterPath.REGISTER,
    element: <Register />,
  },
  {
    path: RouterPath.HOME,
    element: <Login />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          {
            path: RouterPath.DASHBOARD,
            element: <Dashboard />,
          },
          {
            path: RouterPath.CATEGORIES,
            element: <Categories />,
          },
          {
            path: RouterPath.PRODUCTS,
            element: <Products />,
          },
          {
            path: RouterPath.TAGS,
            element: <Tags />,
          },
          {
            path: RouterPath.VARIANT_TYPES,
            element: <VariantTypes />,
          },
        ],
      },
    ],
  },
]);

export default router;
