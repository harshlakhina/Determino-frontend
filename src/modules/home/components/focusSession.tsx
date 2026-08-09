import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";

import CurrentTime from "@/common/components/currentTime";
import { STRINGS } from "@/common/constants/string";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";

import {
  pauseSessionRequest,
  resumeSessionRequest,
  finishSessionRequest,
  sessionExpired,
} from "../slice";

import {
  getRemainingSeconds,
  formatTime,
  calculateProgressMath,
} from "../utils";
import Modal from "@/common/components/modal";
import TimerSuccessModal from "./timerSuccessModal";
import { ICONS } from "@/common/constants/icons";

const sessionStrings = STRINGS.home.focus.session;

function FocusSession() {
  const [, forceRender] = useState(0);

  const dispatch = useAppDispatch();
  const [showFinishModal, setShowFinishModal] = useState(false);

  const {
    session,
    pauseLoading,
    resumeLoading,
    finishLoading,
    showSuccessModal,
    isFinishing,
  } = useAppSelector((state) => state.focus);

  const buttonLoading = pauseLoading || resumeLoading || finishLoading;

  const secondsLeft = session ? getRemainingSeconds(session) : 0;

  const totalSeconds = session ? session.plannedDurationMinutes * 60 : 0;

  const isRunning = session?.status === "RUNNING";

  useEffect(() => {
    if (!isRunning || secondsLeft <= 0) return;

    const timer = setInterval(() => {
      forceRender((value) => value + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, secondsLeft]);

  useEffect(() => {
    if (!session) return;

    if (session.status === "RUNNING" && secondsLeft <= 1 && !isFinishing) {
      dispatch(sessionExpired());
    }
  }, [session, secondsLeft, dispatch]);

  const { radius, circumference, strokeDashoffset, knobX, knobY } =
    calculateProgressMath(secondsLeft, totalSeconds);

  function handleSessionAction() {
    if (isRunning) {
      dispatch(pauseSessionRequest());
    } else {
      dispatch(resumeSessionRequest());
    }
  }

  function handleFinishSession() {
    dispatch(finishSessionRequest("MANUAL"));
    setShowFinishModal(false);
  }

  return (
    <>
      <div className="relative flex min-h-screen select-none flex-col justify-between bg-[#090713] p-4 font-sans text-white">
        {/* Header */}
        <header className="relative z-20 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Icon icon={ICONS.leafOutline} className="h-6 w-6 text-primary-400" />

            <span className="text-lg tracking-tight">
              {sessionStrings.title}
            </span>
          </div>

          <CurrentTime />
        </header>

        {/* Timer */}
        <main className="relative z-10 my-auto flex flex-col items-center justify-center py-6">
          <div className="relative flex items-center justify-center">
            <svg
              className="h-72 w-72 sm:h-80 sm:w-80 md:h-96 md:w-96"
              viewBox="0 0 360 360"
            >
              <defs>
                <linearGradient
                  id="purpleGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#c084fc" />

                  <stop offset="100%" stopColor="#7c3aed" />
                </linearGradient>

                <filter id="glow">
                  <feGaussianBlur stdDeviation="6" result="blur" />

                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Background Circle */}
              <circle
                cx="180"
                cy="180"
                r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="4"
              />

              {/* Progress */}
              <circle
                cx="180"
                cy="180"
                r={radius}
                fill="none"
                stroke="url(#purpleGradient)"
                strokeWidth="5"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                transform="rotate(-90 180 180)"
                filter="url(#glow)"
              />

              {/* Knob */}
              <circle
                cx={knobX}
                cy={knobY}
                r="7"
                fill="#D9D2FF"
                style={{
                  filter: "drop-shadow(0 0 8px #9D88FF)",
                }}
              />
            </svg>

            {/* Center Timer */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <Icon
                icon={ICONS.leafSolid}
                className="mb-2 text-2xl text-primary-400"
              />

              <span className="text-xs tracking-[0.25em] text-primary-300">
                {STRINGS.home.focus.setup.focusing}
              </span>

              <h1 className="font-mono text-5xl sm:text-6xl md:text-7xl">
                {formatTime(secondsLeft)}
              </h1>

              <p className="mt-1 text-sm text-text-tertiary sm:text-base">
                {sessionStrings.ofLabel} {formatTime(totalSeconds)}
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-5">
            {/* Pause / Resume */}

            <button
              type="button"
              // disabled={buttonLoading}
              onClick={handleSessionAction}
              className="w-full rounded-full border border-white/10 bg-white/5 px-8 py-3 sm:w-auto"
            >
              <div className="flex items-center justify-center gap-2">
                <Icon
                  icon={isRunning ? "solar:pause-bold" : "solar:play-bold"}
                />

                {isRunning
                  ? sessionStrings.pauseButton
                  : sessionStrings.resumeButton}
              </div>
            </button>

            {/* Finish */}

            <button
              type="button"
              disabled={buttonLoading}
              onClick={() => setShowFinishModal(true)}
              className="flex w-full items-center justify-center rounded-full bg-primary-600 px-8 py-3 sm:w-auto"
            >
              <Icon icon={ICONS.stop} className="h-6 w-6" />

              {sessionStrings.finishButton}
            </button>
          </div>
        </main>
      </div>

      <Modal
        open={showFinishModal}
        title={sessionStrings.finishModalTitle}
        description={sessionStrings.finishModalDesc}
        confirmText={sessionStrings.finishModalConfirm}
        cancelText={sessionStrings.finishModalCancel}
        confirmLoading={finishLoading}
        onCancel={() => setShowFinishModal(false)}
        onConfirm={handleFinishSession}
      />

      {showSuccessModal && (
        <TimerSuccessModal plannedDuration={session?.plannedDurationMinutes} />
      )}
    </>
  );
}

export default FocusSession;
