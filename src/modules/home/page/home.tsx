import { Navigate } from "react-router-dom";

import { ROUTES } from "@/common/constants/routes";
import { useAppSelector } from "@/common/hooks/reduxHooks";

import GreetingSection from "../components/greetingSection";
import FocusBanner from "../components/focusBanner";
import HomeAnalyticsWrapper from "../components/homeAnalyticsWrapper";
import ProtectedHeader from "@/common/components/protectedHeader";

function Home() {
  const { user } = useAppSelector((state) => state.onBoarding);

  const isOnboardingCompleted = user?.profile?.isOnboardingCompleted ?? false;

  if (!isOnboardingCompleted) {
    return <Navigate to={ROUTES.onboarding} replace />;
  }

  return (
    <main className="min-h-screen px-2 pb-4 pt-12">
      <ProtectedHeader />

      <div className="px-2">
        <GreetingSection />
        <FocusBanner />
        <HomeAnalyticsWrapper />
      </div>
    </main>
  );
}

export default Home;
