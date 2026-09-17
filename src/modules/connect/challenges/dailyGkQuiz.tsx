import { Icon } from "@iconify/react";

function DailyGkQuiz() {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-[#E3E6F0] bg-[#FCFCFF] shadow-[0_6px_20px_rgba(87,70,223,0.06)]">
      {/* Left accent */}
      <div className="absolute left-0 top-0 h-full w-1 bg-[#5746DF]" />

      <div className="flex flex-col gap-6 px-5 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Left content */}
        <div className="min-w-0 flex-1">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#F2EEFF] px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[#F4B740]" />

            <span className="text-[11px] font-bold uppercase tracking-wide text-[#5746DF]">
              Live Today
            </span>
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-[#1C2033]">
            Daily GK Quiz
          </h2>

          <p className="mt-2 max-w-3xl text-sm leading-6 text-[#5A6075]">
            10 fresh general-knowledge and current-affairs questions. Same quiz
            for every aspirant, with a new set every day.
          </p>

          {/* Stats */}
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
            <div>
              <span className="text-lg font-bold text-[#1C2033]">10</span>
              <span className="ml-1.5 text-xs text-[#7C8399]">
                questions
              </span>
            </div>

            <div>
              <span className="text-lg font-bold text-[#1C2033]">8 min</span>
              <span className="ml-1.5 text-xs text-[#7C8399]">
                time limit
              </span>
            </div>

            <div>
              <span className="text-lg font-bold text-[#1C2033]">316</span>
              <span className="ml-1.5 text-xs text-[#7C8399]">
                attempted today
              </span>
            </div>
          </div>

          {/* Reset */}
          <div className="mt-3 flex items-center gap-2 text-xs text-[#7C8399]">
            <span className="h-2 w-2 rounded-full bg-[#F97316]" />
            Resets in 6h 20m
          </div>
        </div>

        {/* Right action */}
        <div className="flex shrink-0 flex-col items-start gap-3 border-t border-[#ECECF5] pt-4 lg:w-56 lg:items-center lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F2EEFF]">
            <span className="text-xl font-bold text-[#5746DF]">GK</span>
          </div>

          <button className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#5746DF] px-5 py-3 text-sm font-bold text-white shadow-[0_6px_16px_rgba(87,70,223,0.18)] transition hover:bg-[#4939C7]">
            Start Quiz
            <Icon icon="solar:arrow-right-linear" className="text-lg" />
          </button>

          <p className="text-center text-xs text-[#7C8399]">
            Test yourself against today&apos;s set
          </p>
        </div>
      </div>
    </section>
  );
}

export default DailyGkQuiz;