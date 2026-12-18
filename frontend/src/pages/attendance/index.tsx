import { Button, Dialog } from "@mui/material";
import { useEffect, useState } from "react";
import { useAuth } from "../../shared/context/AuthContext"; //
import type { Attendance } from "../../shared/types/attendance";
import CreateAttendanceDialog from "./create";

export default function AttendancePage() {
  const [attendances, setAttendances] = useState<Attendance[]>([]);
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const [selectedAttendanceId, setSelectedAttendanceId] = useState<
    number | null
  >(null);

  const { user } = useAuth();

  const fetchURL =
    user?.role === "hrd"
      ? "/api/attendances"
      : `/api/attendances/${user?.username}`;

  useEffect(() => {
    console.log("Fetching attendances from useEffect:", fetchURL);
    if (!user) return;

    fetch(fetchURL, {
      method: "GET",
    })
      .then((response) => response.json())
      .then((data) => {
        const attendances = data.map((item: Attendance) => item);
        console.log(attendances);
        setAttendances(attendances);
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
          console.log(
            "Fetching attendances after adding new attendance:",
            fetchURL,
          );
          const response = await fetch(fetchURL, { method: "GET" });
          const data = await response.json();
          const attendances = data.map((item: Attendance) => item);
          setAttendances(attendances);
        }}
      />
      <ul>
        {attendances.map((attendance) => (
          <li key={attendance.id}>
            {attendance.userId} - {new Date(attendance.date).toLocaleString()}
            <Button
              onClick={() => {
                console.log(attendance);
                setSelectedAttendanceId(attendance.id);
              }}
            >
              View
            </Button>
            <Dialog
              open={selectedAttendanceId === attendance.id}
              onClose={() => setSelectedAttendanceId(null)}
            >
              <img
                src={`http://localhost:3000/storage/attendance/${attendance.fileName}`}
                alt="Attendance"
                style={{ width: "100%" }}
              />
            </Dialog>
          </li>
        ))}
      </ul>
    </div>
  );
}
