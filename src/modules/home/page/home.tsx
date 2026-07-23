import { ROUTES } from "@/common/constants/routes";
import { useAppSelector } from "@/common/hooks/reduxHooks";
import { Navigate } from "react-router-dom";

function Home() {
  const { user } = useAppSelector((state) => state.onBoarding);

  const isOnboardingCompleted = user?.profile?.isOnboardingCompleted ?? false;

  if (!isOnboardingCompleted) {
    return <Navigate to={ROUTES.onboarding} replace />;
  }

  return <h1>Home</h1>;
}

export default Home;
