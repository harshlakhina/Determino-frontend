import { Navigate } from "react-router-dom";

import { ROUTES } from "@/common/constants/routes";
import { useAppSelector } from "@/common/hooks/reduxHooks";

import HomeHeader from "../components/homeHeader";
import GreetingSection from "../components/greetingSection";
import FocusBanner from "../components/focusBanner";
import HomeAnalyticsWrapper from "../components/homeAnalyticsWrapper";

function Home() {
  const { user } = useAppSelector((state) => state.onBoarding);

  const isOnboardingCompleted = user?.profile?.isOnboardingCompleted ?? false;

  if (!isOnboardingCompleted) {
    return <Navigate to={ROUTES.onboarding} replace />;
  }

  return (
    <main className="p-2 px-4">
      <HomeHeader />
      <GreetingSection />
      <FocusBanner />
      <HomeAnalyticsWrapper />
    </main>
  );
}

export default Home;
