import { useEffect } from "react";
import ChallengeHeader from "./challengeHeader";
import DailyGkQuiz from "./dailyGkQuiz";
import DailyHabits from "./dailyHabits";
import TodayLeaderboard from "./todayLeaderboard";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { getChallengesRequest } from "../slice";
import ChallengeListSkeleton from "../skeleton/challengeListSkeleton";

function ChallengeList() {
  const dispatch = useAppDispatch();

  const { getChallengesLoading, getChallengesData, getChallengesError } =
    useAppSelector((state) => state.connect);

  useEffect(() => {
    dispatch(getChallengesRequest());
  }, []);

  if (getChallengesLoading) {
    return <ChallengeListSkeleton />;
  }

  if (getChallengesError) {
    return (
      <div className="flex min-h-52 items-center justify-center">
        <div className="flex max-w-sm flex-col items-center text-center">
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#FEF2F2]">
            <span className="text-lg text-[#DC2626]">!</span>
          </div>

          <h3 className="text-sm font-bold text-[#1C2033]">
            Unable to load challenges
          </h3>

          <p className="mt-1 text-xs leading-5 text-[#7C8399]">
            {getChallengesError}
          </p>

          <button
            type="button"
            onClick={() => dispatch(getChallengesRequest())}
            className="mt-3 rounded-lg bg-[#5746DF] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#4939C7]"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  const quizChallenges = getChallengesData.filter(
    (challenge) => challenge.type === "QUIZ",
  );

  const habitChallenges = getChallengesData.filter(
    (challenge) => challenge.type === "HABIT",
  );

  return (
    <div className="space-y-5">
      <ChallengeHeader />

      <DailyGkQuiz challenges={quizChallenges} />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
        <DailyHabits challenges={habitChallenges} />

        <TodayLeaderboard />
      </div>
    </div>
  );
}

export default ChallengeList;
