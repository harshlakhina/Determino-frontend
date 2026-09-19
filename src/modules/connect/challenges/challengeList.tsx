import { useEffect } from "react";

import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";

import ChallengeHeader from "./challengeHeader";
import DailyGkQuiz from "./dailyGkQuiz";
import DailyHabits from "./dailyHabits";
import TodayLeaderboard from "./todayLeaderboard";

import ChallengeListSkeleton from "../skeleton/challengeListSkeleton";
import TodayLeaderboardSkeleton from "../skeleton/todayLeaderboardSkeleton";

import { getChallengesRequest, getTodayLeaderboardRequest } from "../slice";

function ChallengeList() {
  const dispatch = useAppDispatch();

  const {
    getChallengesLoading,
    getChallengesData,
    getChallengesError,
    getTodayLeaderboardLoading,
    getTodayLeaderboardError,
  } = useAppSelector((state) => state.connect);

  // Get all challenges
  useEffect(() => {
    dispatch(getChallengesRequest());
  }, [dispatch]);

  // Get leaderboard for first QUIZ challenge
  useEffect(() => {
    if (!getChallengesData?.length) return;

    const quizChallenge = getChallengesData.find(
      (challenge) => challenge.type === "QUIZ",
    );

    if (!quizChallenge?.id) return;

    dispatch(getTodayLeaderboardRequest(quizChallenge.id));
  }, [dispatch, getChallengesData]);

  const quizChallenges =
    getChallengesData?.filter((challenge) => challenge.type === "QUIZ") ?? [];

  const habitChallenges =
    getChallengesData?.filter((challenge) => challenge.type === "HABIT") ?? [];

  // Keep the same challenge ID for leaderboard retry
  const quizChallengeId = quizChallenges[0]?.id;

  const handleLeaderboardRetry = () => {
    if (!quizChallengeId) return;

    dispatch(getTodayLeaderboardRequest(quizChallengeId));
  };

  return (
    <div className="space-y-5">
      <ChallengeHeader />

      {/* Quiz Challenges */}
      {getChallengesLoading ? (
        <ChallengeListSkeleton />
      ) : getChallengesError ? (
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
      ) : (
        <DailyGkQuiz challenges={quizChallenges} />
      )}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
        {/* Daily Habits */}
        <div>
          {getChallengesLoading ? (
            <ChallengeListSkeleton />
          ) : getChallengesError ? (
            <div className="flex min-h-52 items-center justify-center">
              <p className="text-sm text-[#DC2626]">
                Unable to load daily habits.
              </p>
            </div>
          ) : (
            <DailyHabits challenges={habitChallenges} />
          )}
        </div>

        {/* Leaderboard */}
        <div>
          {getTodayLeaderboardLoading ? (
            <TodayLeaderboardSkeleton />
          ) : getTodayLeaderboardError ? (
            <div className="flex min-h-52 flex-col items-center justify-center rounded-xl border border-[#E9EAF0] text-center">
              <p className="text-sm font-semibold text-[#1C2033]">
                Unable to load leaderboard
              </p>

              <p className="mt-1 text-xs text-[#7C8399]">
                {getTodayLeaderboardError}
              </p>

              <button
                type="button"
                onClick={handleLeaderboardRetry}
                disabled={!quizChallengeId}
                className="mt-3 rounded-lg bg-[#5746DF] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#4939C7] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Try again
              </button>
            </div>
          ) : (
            <TodayLeaderboard />
          )}
        </div>
      </div>
    </div>
  );
}

export default ChallengeList;
