import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // redirect to login, giữ lại nơi đến để redirect lại sau login
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }
  // nếu đã auth -> render children (thông qua Outlet)
  return <Outlet />;
}