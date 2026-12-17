import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthContext";
import type { Permission } from "./permissions";

interface ProtectedRouteProps {
  permission: Permission;
}

const ProtectedRoute = ({ permission }: ProtectedRouteProps) => {
  const { user, can } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!can(permission)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
