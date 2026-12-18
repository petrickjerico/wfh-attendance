import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import AttendancePage from "./pages/attendance";
import DashboardPage from "./pages/dashboard";
import EmployeePage from "./pages/employee";
import Layout from "./pages/layout";
import LoginPage from "./pages/login";
import ProfilePage from "./pages/profile";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="login" element={<Navigate to="/" />} />
      <Route element={<Layout />}>
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="employee" element={<EmployeePage />} />
        <Route path="attendance" element={<AttendancePage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Route>
    </Routes>
  );
}
