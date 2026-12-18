import { Button } from "@mui/material";
import { useEffect, useState } from "react";
import { useAuth } from "../../shared/context/AuthContext"; //
import type { Attendance } from "../../shared/types/attendance";
import CreateAttendanceDialog from "./create";

export default function AttendancePage() {
  const [attendances, setAttendances] = useState<Attendance[]>([]);
  const [openCreateDialog, setOpenCreateDialog] = useState(false);

  const { user } = useAuth();

  useEffect(() => {
    // Fetch attendances from the backend API
    fetch(`/api/attendances/${user?.username}`, {
      method: "GET",
    })
      .then((response) => response.json())
      .then((data) => {
        setAttendances(data.map((item: Attendance) => item));
      });
  }, [user]);

  const handleClickOpen = () => setOpenCreateDialog(true);

  return (
    <div>
      <h1>Attendance Page</h1>
      <Button variant="contained" color="primary" onClick={handleClickOpen}>
        Add Attendance
      </Button>
      <CreateAttendanceDialog
        open={openCreateDialog}
        onClose={() => setOpenCreateDialog(false)}
        onAttendanceAdded={async () => {
          const response = await fetch(`/api/attendances/${user?.username}`, {
            method: "GET",
          });
          const data = await response.json();
          setAttendances(data.map((item: Attendance) => item));
        }}
      />
      <ul>
        {attendances.map((attendance) => (
          <li key={attendance.id}>
            {attendance.userId} - {attendance.date.toString()}
          </li>
        ))}
      </ul>
    </div>
  );
}
