import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { Icon } from "@iconify/react";
import {
  clearSession,
  closeSuccessModal,
  startFocusSessionRequest,
} from "../slice";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/common/constants/routes";

type Props = {
  plannedDuration: number | undefined;
};
export default function TimerSuccessModal({ plannedDuration = 0 }: Props) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { sessionEndType } = useAppSelector((state) => state.focus);
  const showRepeatButton = sessionEndType === "AUTO";

  function handleContinue() {
    dispatch(closeSuccessModal());
    dispatch(clearSession());
  }
  const session = {
    focusCompleted: "05:00",
    totalPaused: "00:12",
    date: "May 28, 2025",
    totalDuration: "05:00",
    startTime: "04:48 PM",
    endTime: "09:48 PM",
  };

  function handleRepeatSession() {
    dispatch(closeSuccessModal());
    dispatch(
      startFocusSessionRequest({
        plannedDurationMinutes: plannedDuration,
      }),
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4">
      {/* Modal */}
      <div
        className="
          relative
          w-full
          max-w-xl
          rounded-3xl
          border
          border-white/10
          bg-[#17141F]
          shadow-2xl

          max-h-[90vh]
          overflow-y-auto

          p-5
          sm:p-6

          scrollbar-thin
          scrollbar-thumb-violet-600
          scrollbar-track-transparent
        "
      >
        {/* Close */}
        <button
          className="absolute right-4 top-4 text-gray-400 transition hover:text-white"
          onClick={handleContinue}
        >
          <Icon icon="mingcute:close-line" className="h-6 w-6" />
        </button>
        {/* Success Icon */}
        <div className="flex justify-center">
          <div className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full">
            <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-purple-600">
              <Icon
                icon="solar:check-circle-bold"
                className="h-10 w-10 sm:h-12 sm:w-12 text-white"
              />
            </div>
          </div>
        </div>
        {/* Title */}
        <h1 className="mt-3 text-center text-xl font-bold text-violet-400 sm:text-2xl">
          Congratulations!
        </h1>
        <p className="mt-2 text-center text-xs text-gray-400 sm:text-sm">
          You've completed your focus session. 🎉
        </p>
        {/* Summary */}
        <div className="mt-6 rounded-2xl border border-white/10 bg-[#1D1A28]">
          <h2 className="py-4 text-center font-semibold text-violet-300">
            Session Summary
          </h2>

          <div className="grid grid-cols-1 gap-5 px-5 pb-5 md:grid-cols-2">
            {/* Left */}
            <div className="space-y-4">
              <SummaryItem
                icon="solar:target-bold"
                label="Focus Completed"
                value={session.focusCompleted}
              />

              <SummaryItem
                icon="solar:calendar-bold"
                label="Date"
                value={session.date}
              />

              <SummaryItem
                icon="solar:clock-circle-bold"
                label="Start Time"
                value={session.startTime}
              />
            </div>

            {/* Right */}
            <div className="space-y-4">
              <SummaryItem
                icon="solar:pause-circle-bold"
                label="Total Paused"
                value={session.totalPaused}
              />

              <SummaryItem
                icon="solar:stopwatch-bold"
                label="Total Duration"
                value={session.totalDuration}
              />

              <SummaryItem
                icon="solar:flag-bold"
                label="End Time"
                value={session.endTime}
              />
            </div>
          </div>
        </div>
        {/* Footer */}
        <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#1D1A28] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-500/20">
              <Icon
                icon="solar:medal-star-bold"
                className="h-6 w-6 text-violet-400"
              />
            </div>

            <div>
              <p className="text-xs text-white sm:text-sm">
                Amazing focus! You stayed consistent and
              </p>
              <p className="text-xs text-white sm:text-sm">
                made great progress. ✨
              </p>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <p className="text-xs text-gray-400">Focus Score</p>
            <p className="text-sm font-semibold text-violet-400">Great! 🔥</p>
          </div>
        </div>
        {/* Buttons */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {showRepeatButton && (
            <button
              className="flex-1 rounded-xl border border-white/10 py-3 text-sm font-medium text-white transition hover:bg-white/5"
              onClick={handleRepeatSession}
            >
              <span className="flex items-center justify-center gap-2">
                <Icon icon="solar:refresh-bold" />
                Repeat Session
              </span>
            </button>
          )}
          <button
            className="flex-1 rounded-xl bg-gradient-to-r from-violet-600 to-purple-500 py-3 text-sm font-medium text-white transition hover:opacity-90"
            onClick={() => navigate(ROUTES.home)}
          >
            <span className="flex items-center justify-center gap-2">
              <Icon icon="solar:home-2-bold" />
              Go to Home
            </span>
          </button>
        </div>
        ss
      </div>
    </div>
  );
}

function SummaryItem({
  icon,
  label,
  value,
}: {
  icon: string;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <Icon icon={icon} className="h-5 w-5 shrink-0 text-violet-400" />

      <div className="min-w-0">
        <p className="text-xs text-gray-400">{label}</p>
        <p className="break-words text-sm font-semibold text-violet-400">
          {value}
        </p>
      </div>
    </div>
  );
}
