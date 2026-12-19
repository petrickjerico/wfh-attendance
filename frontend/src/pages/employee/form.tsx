import {
  Avatar,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
} from "@mui/material";
import { useEffect, useState } from "react";
import type { User } from "../../shared/types/user";

export default function EmployeeFormDialog({
  userToEdit,
  open,
  onClose,
  onEmployeeAdded,
}: {
  userToEdit?: User;
  open: boolean;
  onClose: () => void;
  onEmployeeAdded: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [avatarSrc, setAvatarSrc] = useState("");
  const [user, setUser] = useState<Partial<User>>(userToEdit || {});

  useEffect(() => {
    setUser(userToEdit || {});
    setAvatarSrc(
      "http://localhost:3000/storage/user/" + userToEdit?.pictureFile,
    );
  }, [userToEdit]);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setAvatarSrc(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddEmployee = async () => {
    if (!user?.name || !user?.username || !user?.email || !user?.role) {
      setError(true);
      return;
    }
    setError(false);
    setLoading(true);
    try {
      const formData = new FormData();
      if (avatarSrc) {
        const blob = await (await fetch(avatarSrc)).blob();
        const file = new File([blob], "user.png", { type: "image/png" });
        formData.append("file", file);
      }

      await fetch(`/api/users`, {
        method: "POST",
        body: (() => {
          formData.append("user", JSON.stringify(user));
          return formData;
        })(),
      });
      onEmployeeAdded();
      setAvatarSrc("");
      setUser({});
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>{userToEdit ? "Edit Employee" : "Add Employee"}</DialogTitle>
      <DialogContent>
        <DialogContentText>
          {userToEdit
            ? "Update the details of the employee."
            : "Fill in the details to add a new employee."}
        </DialogContentText>
        <form>
          <Stack spacing={2} sx={{ mt: 2 }}>
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
              <Avatar
                alt="Picture File"
                src={avatarSrc || ""}
                sx={{ width: 160, height: 160 }}
              />
              <Button variant="contained" component="label">
                Upload Picture
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handleAvatarChange}
                />
              </Button>
            </Stack>
            <TextField
              error={error && !user?.name}
              helperText={error && !user?.name ? "Name is required" : ""}
              label="Name"
              placeholder="Enter full name (e.g. John Doe)"
              value={user?.name || ""}
              onChange={(e) => setUser({ ...user, name: e.target.value })}
            />
            <TextField
              error={error && !user?.username}
              helperText={
                error && !user?.username ? "Username is required" : ""
              }
              label="Username"
              placeholder="Enter username (e.g. johndoe)"
              value={user?.username || ""}
              onChange={(e) => setUser({ ...user, username: e.target.value })}
            />
            <TextField
              error={error && !user?.email}
              helperText={error && !user?.email ? "Email is required" : ""}
              label="Email"
              placeholder="Enter email (e.g. johndoe@example.com)"
              value={user?.email || ""}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
            />
            <FormControl variant="outlined" error={error && !user?.role}>
              <InputLabel id="role-label">Role</InputLabel>
              <Select
                id="role"
                labelId="role-label"
                label="Role"
                value={user?.role || ""}
                onChange={(e) =>
                  setUser({
                    ...user,
                    role: e.target.value,
                  })
                }
              >
                <MenuItem value="employee">Employee</MenuItem>
                <MenuItem value="hrd">HRD</MenuItem>
              </Select>
              {error && !user?.role && (
                <p
                  style={{
                    color: "#d32f2f",
                    margin: "3px 14px 0 14px",
                    fontSize: "0.75rem",
                  }}
                >
                  Role is required
                </p>
              )}
            </FormControl>
          </Stack>
        </form>
      </DialogContent>
      <DialogActions>
        <Button
          onClick={() => {
            setUser(userToEdit || {});
            setError(false);
            onClose();
          }}
          color="error"
        >
          Cancel
        </Button>

        <Button
          onClick={handleAddEmployee}
          color="primary"
          disabled={loading}
          variant="contained"
        >
          Confirm
        </Button>
      </DialogActions>
    </Dialog>
  );
}
