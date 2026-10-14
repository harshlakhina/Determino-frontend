import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";

import type { DailyHabitsProps } from "../types";
import { joinChallengeRequest } from "../slice";

type HabitStatus = "COMPLETED" | "NOT_JOINED" | "IN_PROGRESS";

const GOAL_UI = {
  STUDY_MINUTES: {
    icon: ICONS.book,
    color: "text-[#5746DF]",
    bg: "bg-[#F2EEFF]",
    bar: "bg-[#5746DF]",
  },
  ANSWER_QUESTIONS: {
    icon: ICONS.question,
    color: "text-[#3B82F6]",
    bg: "bg-[#EFF6FF]",
    bar: "bg-[#3B82F6]",
  },
  ACCEPTED_ANSWERS: {
    icon: ICONS.userCheck,
    color: "text-[#F59E0B]",
    bg: "bg-[#FFFBEB]",
    bar: "bg-[#F59E0B]",
  },
} as const;

const DEFAULT_GOAL_UI = {
  icon: ICONS.goals,
  color: "text-[#5746DF]",
  bg: "bg-[#F2EEFF]",
  bar: "bg-[#5746DF]",
};

function getGoalUI(goalType: string | null) {
  return GOAL_UI[goalType as keyof typeof GOAL_UI] ?? DEFAULT_GOAL_UI;
}

function getGoalUnit(goalType: string | null) {
  switch (goalType) {
    case "STUDY_MINUTES":
      return "min";

    case "ANSWER_QUESTIONS":
      return "answered";

    case "ACCEPTED_ANSWERS":
      return "accepted";

    default:
      return "";
  }
}

function getHabitStatus(isJoined: boolean, isCompleted: boolean): HabitStatus {
  if (isCompleted) return "COMPLETED";
  if (!isJoined) return "NOT_JOINED";

  return "IN_PROGRESS";
}

function DailyHabits({ challenges }: DailyHabitsProps) {
  const dispatch = useAppDispatch();

  const { joinChallengeLoading } = useAppSelector((state) => state.connect);

  const handleJoinChallenge = (id: string) => {
    dispatch(joinChallengeRequest(id));
  };

  return (
    <section>
      <div className="mb-4">
        <h2 className="text-lg font-bold text-[#1C2033]">Daily habits</h2>

        <p className="mt-1 text-sm text-[#7C8399]">
          Small, repeatable goals that fit around your preparation.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#E3E6F0] bg-white">
        {challenges.length === 0 ? (
          <div className="px-4 py-8 text-center">
            <p className="text-xs text-[#7C8399]">
              No daily habits available right now.
            </p>
          </div>
        ) : (
          challenges.map((habit, index) => {
          const isJoining = joinChallengeLoading[habit.id] ?? false;

          const currentProgress = habit.currentProgress ?? 0;
          const targetValue = habit.targetValue ?? 0;

          const progress = targetValue
            ? Math.min((currentProgress / targetValue) * 100, 100)
            : 0;

          const goal = getGoalUI(habit.goalType);
          const goalUnit = getGoalUnit(habit.goalType);

          const status = getHabitStatus(habit.isJoined, habit.isCompleted);

          const isCompleted = status === "COMPLETED";
          const isJoined = status !== "NOT_JOINED";

          return (
            <div
              key={habit.id}
              className={`relative px-4 py-4 ${
                index !== challenges.length - 1
                  ? "border-b border-[#ECECF5]"
                  : ""
              }`}
            >
              {/* Left accent */}
              <div
                className={`absolute left-0 top-4 h-16 w-[3px] rounded-r ${
                  isCompleted ? "bg-[#22C55E]" : goal.bar
                }`}
              />

              <div className="flex items-center gap-3">
                {/* Icon */}
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                    isCompleted
                      ? "bg-[#ECFDF5] text-[#22C55E]"
                      : `${goal.bg} ${goal.color}`
                  }`}
                >
                  <Icon
                    icon={isCompleted ? ICONS.checkCircle : goal.icon}
                    className="text-lg"
                  />
                </div>
                {/* Content */}
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-semibold text-[#1C2033]">
                    {habit.title}
                  </h3>

                  <p className="mt-1 truncate text-xs text-[#7C8399]">
                    {habit.description}
                  </p>
                </div>
                {/* Action */}
                {status === "NOT_JOINED" && (
                  <button
                    onClick={() => handleJoinChallenge(habit.id)}
                    disabled={isJoining}
                    type="button"
                    className={`flex shrink-0 items-center justify-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold ${goal.color} ${goal.bar.replace(
                      "bg-",
                      "border-",
                    )} hover:bg-[#F8F7FF] disabled:cursor-not-allowed disabled:opacity-70`}
                  >
                    {isJoining ? (
                      <>
                        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
                        Joining...
                      </>
                    ) : (
                      "Join"
                    )}
                  </button>
                )}
                {/* In Progress */}

                {status === "IN_PROGRESS" && (
                  <div
                    className={`flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-semibold ${goal.color} ${goal.bg} border-current/15`}
                  >
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-40" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
                    </span>

                    <span>In progress</span>
                  </div>
                )}
                {/* Completed */}
                {status === "COMPLETED" && (
                  <div className="flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#22C55E]">
                    <Icon icon={ICONS.checkCircle} className="text-base" />
                    Done
                  </div>
                )}
              </div>

              {/* Progress */}
              {isJoined && (
                <div className="ml-[52px] mt-3">
                  <div className="mb-1.5 flex items-center justify-between text-[11px] font-medium">
                    {/* Current */}
                    <span
                      className={isCompleted ? "text-[#22C55E]" : goal.color}
                    >
                      {currentProgress}

                      {goalUnit && (
                        <span className="ml-1 font-normal">{goalUnit}</span>
                      )}
                    </span>

                    {/* Target */}
                    <span className="text-[#9AA0B2]">
                      / {targetValue}
                      {goalUnit && <span className="ml-1">{goalUnit}</span>}
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="h-1.5 overflow-hidden rounded-full bg-[#EEF0F5]">
                    <div
                      className={`h-full rounded-full ${
                        isCompleted ? "bg-[#22C55E]" : goal.bar
                      }`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })
      )}
      </div>
    </section>
  );
}

export default DailyHabits;
