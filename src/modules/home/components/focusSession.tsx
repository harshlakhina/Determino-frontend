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
import { useNavigate } from "react-router-dom";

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

  const navigate = useNavigate();
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  async function handleFullscreenToggle() {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch (error) {
      console.error("Failed to toggle fullscreen:", error);
    }
  }

  async function handleBack() {
    navigate(-1);
    await document.exitFullscreen();
  }

  return (
    <>
      <div className="relative flex min-h-screen select-none flex-col justify-between bg-[#090713] p-4 font-sans text-white">
        {/* Header */}
        <header className="relative z-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleBack}
              aria-label="Go back"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-colors hover:bg-white/10"
            >
              <Icon icon="lucide:arrow-left" className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2.5">
              <Icon
                icon={ICONS.leafOutline}
                className="h-6 w-6 text-primary-400"
              />

              <span className="text-lg tracking-tight">
                {sessionStrings.title}
              </span>
            </div>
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
              disabled={buttonLoading}
              onClick={handleSessionAction}
              className="w-full rounded-full border border-white/10 bg-white/5 px-8 py-3 sm:w-auto"
            >
              <div className="flex items-center justify-center gap-2">
                <Icon icon={isRunning ? ICONS.pause : ICONS.playBold} />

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

          <button
            type="button"
            onClick={handleFullscreenToggle}
            className="mt-8 flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm text-white/70 transition-colors hover:border-white/20 hover:bg-white/10 hover:text-white"
          >
            <Icon
              icon={isFullscreen ? "lucide:minimize" : "lucide:maximize"}
              className="h-4 w-4"
            />

            {isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
          </button>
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
