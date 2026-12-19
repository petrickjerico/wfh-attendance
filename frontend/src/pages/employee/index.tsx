import {
  Avatar,
  Button,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { useEffect, useState } from "react";
import type { User } from "../../shared/types/user";
import EmployeeFormDialog from "./form";

export default function EmployeePage() {
  const [open, setOpen] = useState(false);
  const [editUser, setEditUser] = useState<User | undefined>(undefined);
  const [employees, setEmployees] = useState<User[]>([]);

  useEffect(() => {
    fetch("/api/users")
      .then((response) => response.json())
      .then((data) => setEmployees(data))
      .catch((error) => console.error("Error fetching employees:", error));
  }, []);

  return (
    <Stack spacing={2}>
      <h1>Employee Page</h1>
      <div>
        <Button variant="contained" onClick={() => setOpen(true)}>
          Add Employee
        </Button>
      </div>
      <EmployeeFormDialog
        open={open}
        userToEdit={editUser}
        onClose={() => {
          setOpen(false);
          setEditUser(undefined);
        }}
        onEmployeeAdded={async () => {
          console.log("Fetching employees after adding new employee");
          const response = await fetch("/api/users", { method: "GET" });
          const data = await response.json();
          const users = data.map((item: User) => item);
          setEmployees(users);
        }}
      />
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Picture</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Username</TableCell>
              <TableCell>Role</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {employees.map((employee) => (
              <TableRow key={employee.username}>
                <TableCell>
                  <Avatar
                    sx={{ width: 60, height: 60 }}
                    alt={employee.username ?? ""}
                    src={`http://localhost:3000/storage/user/${employee.pictureFile ?? ""}`}
                  />
                </TableCell>
                <TableCell>{employee.name}</TableCell>
                <TableCell>{employee.username}</TableCell>
                <TableCell>{employee.role}</TableCell>
                <TableCell>
                  <Button
                    size="small"
                    onClick={() => {
                      setEditUser(employee);
                      setOpen(true);
                    }}
                  >
                    Edit
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Stack>
  );
}
