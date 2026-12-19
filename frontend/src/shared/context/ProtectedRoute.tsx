import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function ProtectedRoute({ role }: { role: "employee" | "hrd" }) {
  const { isAuthenticated, isLoading, user } = useAuth();

  if (isLoading) {
    console.log("Loading authentication status...");
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    console.log("User is not authenticated, redirecting to login...");
    return <Navigate to="/login" replace />;
  }

  if (role && role !== user?.role) {
    console.log("User does not have the required role, redirecting...");
    return <Navigate to="/attendance" replace />;
  }

  return <Outlet />;
}
