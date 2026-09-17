import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";

import type { DailyHabitsProps } from "../types";

function getGoalTypeUI(goalType: string | null) {
  switch (goalType) {
    case "STUDY_MINUTES":
      return {
        icon: ICONS.book,
        color: "text-[#5746DF]",
        bg: "bg-[#F2EEFF]",
        border: "bg-[#5746DF]",
      };

    case "ANSWER_QUESTIONS":
      return {
        icon: ICONS.question,
        color: "text-[#3B82F6]",
        bg: "bg-[#EFF6FF]",
        border: "bg-[#3B82F6]",
      };

    case "ACCEPTED_ANSWERS":
      return {
        icon: ICONS.userCheck,
        color: "text-[#F59E0B]",
        bg: "bg-[#FFFBEB]",
        border: "bg-[#F59E0B]",
      };

    default:
      return {
        icon: ICONS.goals,
        color: "text-[#5746DF]",
        bg: "bg-[#F2EEFF]",
        border: "bg-[#5746DF]",
      };
  }
}

function DailyHabits({ challenges }: DailyHabitsProps) {
  return (
    <section>
      <div className="mb-3">
        <h2 className="text-lg font-bold text-[#1C2033]">Daily habits</h2>

        <p className="mt-1 text-sm text-[#7C8399]">
          Small, repeatable goals that fit around your preparation.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#E3E6F0] bg-white shadow-[0_5px_16px_rgba(87,70,223,0.05)]">
        {challenges.map((habit, index) => {
          const progress = habit.targetValue
            ? Math.min((habit.currentProgress / habit.targetValue) * 100, 100)
            : 0;

          const isDone = habit.isCompleted;
          const isStarted = habit.currentProgress > 0;

          const goalUI = getGoalTypeUI(habit.goalType);

          return (
            <div
              key={habit.id}
              className={`relative flex items-center gap-4 px-4 py-4 ${
                index !== challenges.length - 1
                  ? "border-b border-[#ECECF5]"
                  : ""
              }`}
            >
              {/* Status indicator */}
              <div
                className={`absolute left-0 top-4 h-14 w-[3px] rounded-r ${
                  isDone ? "bg-[#22C55E]" : goalUI.border
                }`}
              />

              {/* Icon */}
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${
                  isDone
                    ? "bg-[#ECFDF5] text-[#22C55E]"
                    : `${goalUI.bg} ${goalUI.color}`
                }`}
              >
                <Icon
                  icon={isDone ? ICONS.checkCircle : goalUI.icon}
                  className="text-xl"
                />
              </div>

              {/* Content */}
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-bold text-[#1C2033]">
                  {habit.title}
                </h3>

                <p className="mt-1 truncate text-xs text-[#7C8399]">
                  {habit.description}
                </p>
              </div>

              {/* Progress */}
              <div className="hidden w-48 shrink-0 md:block">
                <div className="h-1.5 overflow-hidden rounded-full bg-[#E7E9F3]">
                  <div
                    className={`h-full rounded-full ${
                      isDone ? "bg-[#22C55E]" : goalUI.border
                    }`}
                    style={{
                      width: `${progress}%`,
                    }}
                  />
                </div>

                <div className="mt-1.5 flex justify-between text-xs font-semibold">
                  <span className={isDone ? "text-[#22C55E]" : goalUI.color}>
                    {habit.currentProgress}
                  </span>

                  <span className="text-[#7C8399]">
                    of {habit.targetValue ?? 0}
                  </span>
                </div>
              </div>

              {/* Action */}
              {isDone ? (
                <button
                  disabled
                  className="flex shrink-0 items-center gap-1.5 rounded-lg bg-[#22C55E] px-4 py-2.5 text-xs font-bold text-white"
                >
                  <Icon icon={ICONS.checkCircle} className="text-sm" />
                  Done today
                </button>
              ) : isStarted ? (
                <button
                  disabled
                  className={`shrink-0 rounded-lg px-4 py-2.5 text-xs font-bold text-white ${goalUI.border}`}
                >
                  In progress
                </button>
              ) : (
                <button
                  className={`shrink-0 rounded-lg border px-4 py-2.5 text-xs font-semibold ${goalUI.color}`}
                >
                  Join
                </button>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default DailyHabits;
