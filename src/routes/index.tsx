import { createBrowserRouter } from "react-router-dom";
import HomePage from "@/pages/market/HomePage";
import HistoryPage from "@/pages/market/HistoryPage";
import LoginPage from "@/pages/auth/LoginPage";
import RegisterPage from "@/pages/auth/RegisterPage";
import ProtectedRoute from "@/middleware/ProtectedRoute";
import { MainLayout } from "@/components/layout/MainLayout";
import NotFoundPage from "@/pages/error/NotFoundPage";
import ErrorPage from "@/pages/error/ErrorPage";

const publicRoutes = [
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
];

const privateRoutes = [
  {
    path: "/",
    element: <ProtectedRoute />,
    errorElement: <ErrorPage />, // Bắt lỗi cho toàn bộ private routes
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            path: "/",
            element: <HomePage />,
          },
          {
            path: "/history",
            element: <HistoryPage />,
          }
        ]
      }
    ],
  },
];

const router = createBrowserRouter([
  ...publicRoutes,
  ...privateRoutes,
  {
    path: "*",
    element: <NotFoundPage />, // Catch all undefined routes
  }
]);

export default router;

