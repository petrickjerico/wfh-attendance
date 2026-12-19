import {
  Button,
  Dialog,
  DialogContent,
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
import { useAuth } from "../../shared/context/AuthContext"; //
import type { Attendance } from "../../shared/types/attendance";
import AttendanceFormDialog from "./form";

export default function AttendancePage() {
  const [attendances, setAttendances] = useState<Attendance[]>([]);
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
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
    <Stack spacing={2}>
      <h1>Attendance Page</h1>
      <div>
        <Button variant="contained" color="primary" onClick={handleClickOpen}>
          Add Attendance
        </Button>
      </div>
      <AttendanceFormDialog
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
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Date</TableCell>
              <TableCell>Image</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {attendances.map((attendance) => (
              <TableRow key={attendance.id}>
                <TableCell>
                  {new Date(attendance.date).toLocaleString()}
                </TableCell>
                <TableCell>
                  <img
                    src={`http://localhost:3000/storage/attendance/${attendance.fileName}`}
                    alt="Attendance"
                    onClick={() => setSelectedImage(attendance.fileName)}
                    style={{
                      width: 120,
                      height: 80,
                      objectFit: "contain",
                      cursor: "pointer",
                    }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Dialog
        open={selectedImage !== null}
        onClose={() => setSelectedImage(null)}
        maxWidth="lg"
      >
        <DialogContent sx={{ p: 1 }}>
          {selectedImage && (
            <img
              src={`http://localhost:3000/storage/attendance/${selectedImage}`}
              alt="Attendance enlarged"
              style={{ maxWidth: "90vw", maxHeight: "90vh", display: "block" }}
            />
          )}
        </DialogContent>
      </Dialog>
    </Stack>
  );
}
