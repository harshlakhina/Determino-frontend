import { Icon } from "@iconify/react";
import type { DailyGkQuizProps } from "../types";

function DailyGkQuiz({ challenges }: DailyGkQuizProps) {
  return (
    <section className="rounded-xl border border-[#E3E6F0] bg-[#FCFCFF] shadow-[0_4px_14px_rgba(87,70,223,0.05)]">
      {challenges.map((challenge) => (
        <div
          key={challenge.id}
          className="flex flex-col gap-4 px-4 py-4 sm:px-5 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="min-w-0 flex-1">
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#F2EEFF] px-2.5 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F4B740]" />

              <span className="text-[10px] font-bold uppercase tracking-wide text-[#5746DF]">
                Live Today
              </span>
            </div>

            <h2 className="text-lg font-bold text-[#1C2033]">
              {challenge.title}
            </h2>

            <p className="mt-1 text-xs leading-5 text-[#6B7280]">
              {challenge.description}
            </p>

            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              <div>
                <span className="text-sm font-bold text-[#1C2033]">
                  {challenge.targetValue ?? 0}
                </span>
                <span className="ml-1 text-[11px] text-[#7C8399]">
                  questions
                </span>
              </div>

              <div>
                <span className="text-sm font-bold text-[#1C2033]">
                  {challenge.currentProgress}
                </span>
                <span className="ml-1 text-[11px] text-[#7C8399]">
                  completed
                </span>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-center gap-2 lg:w-40">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F2EEFF]">
              <span className="text-base font-bold text-[#5746DF]">GK</span>
            </div>

            <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#5746DF] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#4939C7]">
              Start Quiz
              <Icon icon="solar:arrow-right-linear" className="text-base" />
            </button>
          </div>
        </div>
      ))}
    </section>
  );
}

export default DailyGkQuiz;
