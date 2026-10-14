import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";

import { ROUTES } from "@/common/constants/routes";

import type { DailyGkQuizProps } from "../types";

function DailyGkQuiz({ challenges }: DailyGkQuizProps) {
  const navigate = useNavigate();

  if (challenges.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#DDD9F3] bg-white px-6 py-8 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-50">
          <Icon icon="solar:quiz-bold" className="text-2xl text-primary-600" />
        </div>

        <h3 className="mt-3 text-sm font-bold text-[#171A2B]">
          No quiz challenges live today
        </h3>

        <p className="mt-1 text-xs text-[#687083]">
          Check back tomorrow for the next GK challenge!
        </p>
      </div>
    );
  }

  return (
    <section className="w-full space-y-3">
      {challenges.map((challenge) => {
        const hasTarget = challenge.targetValue !== null;
        const isCompleted = challenge.todayQuiz?.isAttempted ?? false;

        return (
          <div
            key={challenge.id}
            className={`relative w-full overflow-hidden rounded-2xl border bg-white shadow-[0_4px_14px_rgba(87,70,223,0.05)] ${
              isCompleted
                ? "border-[#D7EBDD] shadow-[0_4px_14px_rgba(34,197,94,0.05)]"
                : "border-[#DDD9F3]"
            }`}
          >
            {/* Desktop Left Border */}
            <div
              className={`absolute left-0 top-0 hidden h-full w-1 sm:block ${
                isCompleted ? "bg-[#22C55E]" : "bg-[#5746DF]"
              }`}
            />

            {/* Mobile Top Border */}
            <div
              className={`absolute left-0 top-0 h-1 w-full sm:hidden ${
                isCompleted ? "bg-[#22C55E]" : "bg-[#5746DF]"
              }`}
            />

            <div className="flex flex-col sm:flex-row">
              {/* Main Content */}
              <div className="min-w-0 flex-1 px-6 pb-5 pt-7 sm:flex sm:flex-col sm:justify-center sm:px-7 sm:py-6 sm:pl-9">
                {/* Status */}
                <div
                  className={`mb-4 inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 ${
                    isCompleted ? "bg-[#ECFDF3]" : "bg-[#F2EEFF]"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isCompleted ? "bg-[#22C55E]" : "bg-[#F4A261]"
                    }`}
                  />

                  <span
                    className={`text-[10px] font-bold uppercase tracking-wide ${
                      isCompleted ? "text-[#16A34A]" : "text-[#5746DF]"
                    }`}
                  >
                    {isCompleted ? "Completed Today" : "Live Today"}
                  </span>
                </div>

                {/* Title */}
                <h2 className="text-2xl font-black tracking-tight text-[#171A2B] sm:text-[26px]">
                  {challenge.title}
                </h2>

                {/* Description */}
                <p className="mt-2 max-w-3xl text-xs leading-5 text-[#687083] sm:text-sm sm:leading-6">
                  {challenge.description}
                </p>

                {/* Stats */}
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                  {hasTarget && (
                    <div>
                      <span className="text-lg font-bold text-[#171A2B]">
                        {challenge.targetValue}
                      </span>

                      <span className="ml-1.5 text-[11px] text-[#73798A]">
                        questions
                      </span>
                    </div>
                  )}

                  <div>
                    <span className="text-lg font-bold text-[#171A2B]">
                      {challenge.currentProgress}
                    </span>

                    <span className="ml-1.5 text-[11px] text-[#73798A]">
                      completed
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wide text-[#8B91A3]">
                      {challenge.resetPeriod}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Action */}
              <div
                className={`flex w-full items-center gap-5 border-t px-6 py-5 sm:w-[250px] sm:flex-col sm:justify-center sm:border-l sm:border-t-0 sm:px-7 sm:py-6 ${
                  isCompleted ? "border-[#E1EFE4]" : "border-[#E8E7EF]"
                }`}
              >
                {/* GK Icon */}
                <div
                  className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-[18px] sm:h-[70px] sm:w-[70px] ${
                    isCompleted ? "bg-[#ECFDF3]" : "bg-[#F2EEFF]"
                  }`}
                >
                  {isCompleted ? (
                    <Icon
                      icon="solar:check-circle-bold"
                      className="text-3xl text-[#22C55E]"
                    />
                  ) : (
                    <span className="text-xl font-bold text-[#5746DF] sm:text-[22px]">
                      GK
                    </span>
                  )}
                </div>

                <div className="min-w-0 flex-1 sm:w-full sm:flex-none">
                  {/* Button */}
                  <button
                    type="button"
                    onClick={() => {
                      if (isCompleted) {
                        if (!challenge.todayQuiz?.id) return;

                        navigate(
                          ROUTES.dailyGkQuizResult(challenge.todayQuiz.id),
                        );
                        return;
                      }

                      navigate(ROUTES.dailyGkQuiz(challenge.id));
                    }}
                    className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-bold text-white transition sm:text-sm ${
                      isCompleted
                        ? "bg-[#22C55E] hover:bg-[#16A34A]"
                        : "bg-[#5746DF] hover:bg-[#4939C7]"
                    }`}
                  >
                    {isCompleted ? "View Results" : "Start Quiz"}

                    <Icon
                      icon="solar:arrow-right-linear"
                      className="text-base sm:text-lg"
                    />
                  </button>

                  {/* Helper Text */}
                  <p className="mt-2 hidden text-center text-[10px] text-[#8A8F9F] sm:block">
                    {isCompleted
                      ? "Review your quiz results"
                      : "Test yourself against today's set"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default DailyGkQuiz;
