import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "@/hooks/store";

// Component bảo vệ các trang yêu cầu đăng nhập
const ProtectedRoute = () => {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <Outlet />; // Render các component con bên trong
};

export default ProtectedRoute;
