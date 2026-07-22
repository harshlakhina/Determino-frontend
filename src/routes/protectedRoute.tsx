import { Navigate, Outlet } from "react-router-dom";
import { ROUTES } from "@/common/constants/routes";
import { useAppSelector } from "@/common/hooks/reduxHooks";

function ProtectedRoute() {
  const isAuthenticated = Boolean(
    useAppSelector(
      (state) =>
        state.login.user?.accessToken || state.signUp.user?.accessToken,
    ),
  );

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.login} replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
