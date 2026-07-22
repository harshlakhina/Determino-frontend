import { Navigate, Outlet } from "react-router-dom";
import { ROUTES } from "@/common/constants/routes";
import { useAppSelector } from "@/common/hooks/reduxHooks";

function PublicRoutes() {
  const isAuthenticated = Boolean(
    useAppSelector(
      (state) =>
        state.login.user?.accessToken || state.signUp.user?.accessToken,
    ),
  );

  if (isAuthenticated) {
    return <Navigate to={ROUTES.onboarding} replace />;
  }

  return <Outlet />;
}

export default PublicRoutes;
