import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    console.log("Loading authentication status...");
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    console.log("User is not authenticated, redirecting to login...");
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
