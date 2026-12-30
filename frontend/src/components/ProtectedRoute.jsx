import { Navigate, Outlet, useLocation } from "react-router-dom";
import DesktopMenubar from "./Menu/DesktopMenubar";

export default function ProtectedRoute() {
  const location = useLocation();
  // Replace this with your auth context, Redux state, or token check
  const isAuthenticated = Boolean(localStorage.getItem("token"));

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return (
  <>
  <DesktopMenubar />
  <Outlet />
  </>);
}
