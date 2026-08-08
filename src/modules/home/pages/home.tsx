import { Navigate } from "react-router-dom";
import { useEffect } from "react";

import { ROUTES } from "@/common/constants/routes";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";

import HomeHeader from "../components/homeHeader";
import GreetingSection from "../components/greetingSection";
import FocusBanner from "../components/focusBanner";
import HomeStastsCard from "../components/homeStatsCards";
import HeatMap from "../components/heatMap";
import RecentSessions from "../components/recentSession";

import { analyticsRequest } from "../slice";
function Home() {
  const { user } = useAppSelector((state) => state.onBoarding);

  const { analyticsData } = useAppSelector((state) => state.focus);

  const dispatch = useAppDispatch();

  const isOnboardingCompleted = user?.profile?.isOnboardingCompleted ?? false;

  useEffect(() => {
    if (isOnboardingCompleted) {
      dispatch(analyticsRequest());
    }
  }, [dispatch, isOnboardingCompleted]);

  if (!isOnboardingCompleted) {
    return <Navigate to={ROUTES.onboarding} replace />;
  }

  return (
    <main className="p-2 px-4">
      <HomeHeader />
      <GreetingSection />
      <FocusBanner />
      <HomeStastsCard
        data={{
          todaymin: analyticsData?.todayStudyMinutes,
          totalmin: analyticsData?.totalStudyMinutes,
        }}
      />
      <HeatMap data={analyticsData?.heatMap} />
      <RecentSessions data={analyticsData?.recentSessions} />
    </main>
  );
}

export default Home;
