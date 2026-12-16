import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import App from "./App";
import EmployeePage from "./routes/employee";
import HrdPage from "./routes/hrd";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/employee" element={<EmployeePage />} />
        <Route path="/hrd" element={<HrdPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
