import { Button } from "@mui/material";
import { useEffect, useState } from "react";
import type { User } from "../../shared/types/user";
import CreateEmployeeDialog from "./create";

export default function EmployeePage() {
  const [open, setOpen] = useState(false);
  const [employees, setEmployees] = useState<User[]>([]);

  useEffect(() => {
    fetch("/api/users")
      .then((response) => response.json())
      .then((data) => setEmployees(data))
      .catch((error) => console.error("Error fetching employees:", error));
  }, []);

  return (
    <div>
      <h1>Employee Page</h1>
      <Button onClick={() => setOpen(true)}>Add Employee</Button>
      <CreateEmployeeDialog
        open={open}
        onClose={() => setOpen(false)}
        onEmployeeAdded={async () => {
          console.log("Fetching employees after adding new employee");
          const response = await fetch("/api/users", { method: "GET" });
          const data = await response.json();
          const users = data.map((item: User) => item);
          setEmployees(users);
        }}
      />
      <ul>
        {employees.map((employee) => (
          <li key={employee.username}>
            {employee.name} - {employee.role}
          </li>
        ))}
      </ul>
    </div>
  );
}
