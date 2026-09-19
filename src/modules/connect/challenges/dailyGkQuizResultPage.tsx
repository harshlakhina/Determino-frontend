import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";

import { ICONS } from "@/common/constants/icons";
import { ROUTES } from "@/common/constants/routes";
import { useAppSelector } from "@/common/hooks/reduxHooks";

function DailyGkQuizResultPage() {
  const navigate = useNavigate();

  const { submitDailyGkQuizData } = useAppSelector((state) => state.connect);

  if (!submitDailyGkQuizData) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FCFCFF] px-6">
        <p className="text-sm font-medium text-[#7C8399]">
          No quiz result found.
        </p>
      </div>
    );
  }

  const { score, totalQuestions } = submitDailyGkQuizData;

  const percentage =
    totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#FCFCFF] px-6 py-10">
      <div className="mx-auto max-w-2xl">
        <div className="rounded-2xl border border-[#E3E6F0] bg-white p-8 text-center">
          {/* Icon */}
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F2EEFF]">
            <Icon icon={ICONS.trophy} className="text-3xl text-[#5746DF]" />
          </div>

          {/* Title */}
          <h1 className="mt-5 text-2xl font-bold text-[#1C2033]">
            Quiz Completed
          </h1>

          <p className="mt-2 text-sm text-[#7C8399]">
            Here is your quiz result.
          </p>

          {/* Score */}
          <div className="mt-8">
            <p className="text-5xl font-bold text-[#5746DF]">
              {score}/{totalQuestions}
            </p>

            <p className="mt-2 text-sm font-medium text-[#7C8399]">
              {percentage}% Score
            </p>
          </div>

          {/* Actions */}
          <div className="mt-8 flex gap-3">
            <button
              type="button"
              onClick={() => navigate(ROUTES.connect)}
              className="flex-1 rounded-lg border border-[#E3E6F0] px-5 py-3 text-sm font-semibold text-[#1C2033] transition hover:bg-[#F7F7FB]"
            >
              Back to Connect
            </button>

            <button
              type="button"
              onClick={() => navigate(ROUTES.connect)}
              className="flex-1 rounded-lg bg-[#5746DF] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#4B3BC7]"
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DailyGkQuizResultPage;
