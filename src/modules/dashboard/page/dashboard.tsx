import { ROUTES } from "@/common/constants/routes";
import { useAppSelector } from "@/common/hooks/reduxHooks";
import { Navigate } from "react-router-dom";

function DashBoard() {
  const { user } = useAppSelector((state) => state.onBoarding);

  const isOnboardingCompleted = user?.profile?.isOnboardingCompleted ?? false;

  if (!isOnboardingCompleted) {
    return <Navigate to={ROUTES.onboarding} replace />;
  }

  return <h1>DashBoard</h1>;
}

export default DashBoard;
