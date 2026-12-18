import { Avatar } from "@mui/material";
import Button from "@mui/material/Button";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../shared/context/AuthContext";
import type { User } from "../../shared/types/user";

export default function ProfilePage() {
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();
  const [profileUser, setProfileUser] = useState<User | null>(null);

  useEffect(() => {
    const fetchProfileUser = async () => {
      if (isAuthenticated && user) {
        const u = await fetch(
          `http://localhost:3000/api/users/${user.username}`,
        );
        const profileUser = await u.json();
        setProfileUser(profileUser);
      }
    };
    fetchProfileUser();
  }, [isAuthenticated, user]);

  return (
    <div>
      <h1>Profile Page</h1>
      <Avatar
        sx={{ width: 240, height: 240 }}
        alt={user?.username ?? ""}
        src={`http://localhost:3000/storage/user/${profileUser?.pictureFile ?? ""}`}
      />
      {user && (
        <div>
          <p>Name: {profileUser?.name}</p>
          <p>Email: {profileUser?.email}</p>
          <p>Role: {profileUser?.role}</p>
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
