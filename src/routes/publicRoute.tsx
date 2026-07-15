import { Navigate, Outlet } from "react-router-dom";

function PublicRoutes() {
  const isAuthenticated = false;

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />
}

export default PublicRoutes;
