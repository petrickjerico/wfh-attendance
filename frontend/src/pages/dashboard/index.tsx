import { useLocation, useNavigate } from "react-router-dom";
import Button from "../../shared/components/buttons/button";

export default function DashboardPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = location.state || {};

  return (
    <div>
      <h1>Dashboard</h1>
      {user && (
        <div>
          <p>ID: {user.name}</p>
          <p>Role: {user.role}</p>
          <p>Username: {user.username}</p>
          <p>Email: {user.email}</p>
        </div>
      )}
      <Button onClick={() => navigate("/login")}>Log Out</Button>
    </div>
  );
}
