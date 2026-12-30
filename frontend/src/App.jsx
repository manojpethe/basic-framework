import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home/Home.jsx";
import Login from "./pages/Login/Login.jsx";
import Dashboard from "./pages/Dashboard/Dashboard.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Reports from "./pages/Reports/Reports.jsx";

export default function App() {
  return (
    <>
    {/* <DesktopMenubar /> */}
    <Routes>
      {/* Unprotected / Public Routes */}
      <Route path="/" element={<Login />} />

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/home" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/reports" element={<Reports />} />
      </Route>

      {/* Fallback for unknown URLs */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </>
  );
}