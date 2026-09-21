import type { DailyGkQuizResultOverviewProps } from "../types";

function DailyGkQuizResultOverview({
  score,
  totalQuestions,
  percentage,
  submittedAt,
}: DailyGkQuizResultOverviewProps) {
  const incorrectAnswers = totalQuestions - score;

  const submittedTime = new Date(submittedAt).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <section className="space-y-6">
      {/* Top Header */}
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5746DF]">
            Quiz Result
          </p>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#171A2B] sm:text-3xl">
            Daily GK Challenge
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#8A8F9F]">
            Review each question one at a time and see exactly what you
            answered.
          </p>
        </div>

        {/* Score */}
        <div className="shrink-0 rounded-2xl border border-[#E5E5EE] bg-white px-7 py-5 text-center shadow-sm">
          <p className="text-2xl font-bold text-[#5746DF] sm:text-3xl">
            {score} / {totalQuestions}
          </p>

          <p className="mt-1.5 text-xs font-medium text-[#8A8F9F]">
            {percentage}% score
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {/* Correct */}
        <div className="rounded-2xl border border-[#E3E6F0] bg-white px-5 py-5 shadow-sm">
          <p className="text-2xl font-bold text-[#171A2B]">{score}</p>

          <p className="mt-1 text-xs font-medium text-[#8A8F9F]">
            Correct answers
          </p>
        </div>

        {/* Incorrect */}
        <div className="rounded-2xl border border-[#E3E6F0] bg-white px-5 py-5 shadow-sm">
          <p className="text-2xl font-bold text-[#171A2B]">
            {incorrectAnswers}
          </p>

          <p className="mt-1 text-xs font-medium text-[#8A8F9F]">
            Incorrect answers
          </p>
        </div>

        {/* Submitted */}
        <div className="rounded-2xl border border-[#E3E6F0] bg-white px-5 py-5 shadow-sm">
          <p className="text-xl font-bold text-[#171A2B]">{submittedTime}</p>

          <p className="mt-1 text-xs font-medium text-[#8A8F9F]">Submitted</p>
        </div>
      </div>
    </section>
  );
}

export default DailyGkQuizResultOverview;
