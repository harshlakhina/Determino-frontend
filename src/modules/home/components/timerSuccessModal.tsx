import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { ROUTES } from "@/common/constants/routes";
import { STRINGS } from "@/common/constants/string";
import { ICONS } from "@/common/constants/icons";

import {
  clearSession,
  closeSuccessModal,
  startFocusSessionRequest,
} from "../slice";
import type { TimerSuccessModalProps } from "../types";

export default function TimerSuccessModal({
  plannedDuration = 0,
}: TimerSuccessModalProps) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { sessionEndType } = useAppSelector((state) => state.focus);

  const showRepeatButton = sessionEndType === "AUTO";
  const handleRepeatSession = () => {
    dispatch(closeSuccessModal());

    dispatch(
      startFocusSessionRequest({
        plannedDurationMinutes: plannedDuration,
      }),
    );
  };

  const handleViewProgress = async () => {
    dispatch(clearSession());
    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch (error) {
        console.error("Failed to exit fullscreen:", error);
      }
    }
    dispatch(closeSuccessModal());
    navigate(ROUTES.home);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">
      {/* Modal */}
      <div className="relative w-full max-w-xl rounded-2xl border border-white/10 bg-[#12101f] shadow-2xl">
        <div className="px-5 py-6 sm:px-7 sm:py-7">
          {/* Success Icon */}
          <div className="relative mx-auto flex h-24 w-24 items-center justify-center">
            {/* Glow */}
            <div className="absolute inset-2 rounded-full bg-primary-600/20 blur-xl" />

            {/* Circle */}
            <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-primary-700">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white">
                <Icon icon={ICONS.check} className="h-7 w-7 text-primary-600" />
              </div>
            </div>

            {/* Small stars */}
            <Icon
              icon={ICONS.starSolid}
              className="absolute left-0 top-5 h-3 w-3 text-primary-400"
            />

            <Icon
              icon={ICONS.starSolid}
              className="absolute right-1 top-3 h-3 w-3 text-yellow-400"
            />

            <Icon
              icon={ICONS.starSolid}
              className="absolute right-0 bottom-4 h-2.5 w-2.5 text-primary-400"
            />
          </div>

          {/* Heading */}
          <div className="mt-2 text-center">
            <h1 className="text-2xl font-bold text-white">
              {STRINGS.home.timerSuccessModal.session}{" "}
              <span className="text-primary-400">
                {STRINGS.home.timerSuccessModal.complete}
              </span>
            </h1>

            <p className="mt-2 text-sm text-gray-400">
              {STRINGS.home.timerSuccessModal.subtitle}
            </p>

            <p className="mt-1 text-sm text-gray-400">
              {STRINGS.home.timerSuccessModal.streak}
            </p>
          </div>

          {/* Session Recorded */}
          <div className="mt-6 flex items-center gap-3 rounded-xl border border-white/10 bg-[#1b1828] p-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-600">
              <Icon icon={ICONS.checkSimple} className="h-7 w-7 text-white" />
            </div>

            <div>
              <p className="text-sm font-semibold text-white">
                {STRINGS.home.timerSuccessModal.recordedTitle}
              </p>

              <p className="mt-1 text-xs text-gray-400">
                {STRINGS.home.timerSuccessModal.recordedDesc}
              </p>
            </div>
          </div>

          {/* Motivation */}
          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-white/10" />

            <div className="flex items-center gap-2 whitespace-nowrap text-xs text-gray-400">
              <Icon
                icon={ICONS.starSolid}
                className="h-3.5 w-3.5 text-yellow-400"
              />
              {STRINGS.home.timerSuccessModal.quote}
            </div>

            <div className="h-px flex-1 bg-white/10" />
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            {showRepeatButton && (
              <button
                type="button"
                onClick={handleRepeatSession}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 text-sm font-medium text-primary-300 transition hover:bg-white/5"
              >
                <Icon icon={ICONS.refreshSolid} className="h-4 w-4" />
                {STRINGS.home.timerSuccessModal.startAnother}
              </button>
            )}

            <button
              type="button"
              onClick={handleViewProgress}
              className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary-600 to-primary-500 text-sm font-semibold text-white transition hover:opacity-90"
            >
              <Icon icon={ICONS.chart} className="h-4 w-4" />
              {STRINGS.home.timerSuccessModal.viewProgress}
              <Icon icon={ICONS.arrowRightSolid} className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
