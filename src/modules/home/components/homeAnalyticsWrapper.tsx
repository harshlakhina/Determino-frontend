import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { analyticsRequest } from "../slice";

import HomeStastsCard from "./homeStatsCards";
import HeatMap from "./heatMap";
import RecentSessions from "./recentSession";

function HomeAnalyticsWrapper() {
  const dispatch = useAppDispatch();
  const { analyticsData, analyticsLoading } = useAppSelector(
    (state) => state.focus,
  );

  useEffect(() => {
    dispatch(analyticsRequest());
  }, []);

  return (
    <>
      <HomeStastsCard
        data={{
          todaymin: analyticsData?.todayStudyMinutes,
          totalmin: analyticsData?.totalStudyMinutes,
        }}
        isLoading={analyticsLoading}
      />
      <HeatMap
        data={analyticsData?.heatMap}
        isLoading={analyticsLoading}
      />
      <RecentSessions
        data={analyticsData?.recentSessions}
        isLoading={analyticsLoading}
      />
    </>
  );
}

export default HomeAnalyticsWrapper;
