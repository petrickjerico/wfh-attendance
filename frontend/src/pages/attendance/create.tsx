import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import { useCallback, useRef, useState } from "react";
import Webcam from "react-webcam";
import { useAuth } from "../../shared/context/AuthContext";

export default function CreateAttendanceDialog({
  open,
  onClose,
  onAttendanceAdded,
}: {
  open: boolean;
  onClose: () => void;
  onAttendanceAdded: () => void;
}) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const webcamRef = useRef<Webcam>(null);
  const [screenshot, setScreenshot] = useState<string | null>(null);
  const capture = useCallback(() => {
    if (webcamRef.current) {
      return webcamRef.current.getScreenshot();
    }
    return null;
  }, [webcamRef]);

  const handleTakePhoto = () => {
    const screenshot = capture();
    setScreenshot(screenshot);
  };

  const handleAddAttendance = async () => {
    if (!screenshot) {
      return;
    }
    setLoading(true);
    try {
      const blob = await (await fetch(screenshot)).blob();
      const file = new File([blob], "attendance.png", { type: "image/png" });
      await fetch(`/api/attendances`, {
        method: "POST",
        body: (() => {
          const formData = new FormData();
          formData.append("username", user?.username ?? "");
          formData.append("file", file);
          return formData;
        })(),
      });
      onAttendanceAdded();
      setScreenshot(null);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>Add Attendance</DialogTitle>
      <DialogContent>
        <DialogContentText>
          Take a picture to mark your attendance.
        </DialogContentText>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mt: 2,
            height: "100%",
          }}
        >
          {screenshot && (
            <img
              src={screenshot}
              alt="Screenshot"
              style={{ maxWidth: "100%", marginBottom: "16px" }}
            />
          )}
          {!screenshot && (
            <Webcam
              audio={false}
              style={{ width: "100%", height: "100%" }}
              screenshotFormat="image/png"
              ref={webcamRef}
              videoConstraints={{ facingMode: "user" }}
              mirrored={true}
            />
          )}
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="error">
          Cancel
        </Button>
        {screenshot && (
          <Button
            onClick={() => setScreenshot(null)}
            color="primary"
            disabled={loading}
          >
            Retake
          </Button>
        )}
        <Button
          onClick={screenshot ? handleAddAttendance : handleTakePhoto}
          color="primary"
          disabled={loading}
          variant="contained"
        >
          {screenshot ? "Confirm" : "Take a photo"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
