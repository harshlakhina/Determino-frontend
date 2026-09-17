import ChallengeHeader from "./challengeHeader";
import DailyGkQuiz from "./dailyGkQuiz";
import DailyHabits from "./dailyHabits";
import TodayLeaderboard from "./todayLeaderboard";

function ChallengeList() {
  // if (loading) {
  //   return <ChallengeListSkeleton />;
  // }

  return (
    <div className="space-y-5">
      <ChallengeHeader />

      <DailyGkQuiz />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
        <DailyHabits />

        <TodayLeaderboard />
      </div>
    </div>
  );
}

export default ChallengeList;
