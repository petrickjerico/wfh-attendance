import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../shared/context/AuthContext";

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  return (
    <div>
      <h1>Profile Page</h1>
      {user && (
        <div>
          <p>Username: {user.username}</p>
          <p>Email: {user.email}</p>
          <p>Role: {user.role}</p>
        </div>
      )}
      <Button
        onClick={() => {
          logout().then(() => navigate("/"));
        }}
      >
        Logout
      </Button>
    </div>
  );
}
