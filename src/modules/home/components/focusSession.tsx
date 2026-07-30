import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import CurrentTime from "@/common/components/currentTime";
import Loader from "@/common/components/loader";
import { STRINGS } from "@/common/constants/string";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { checkCurrentSessionRequest } from "../slice";
import {
  getRemainingSeconds,
  formatTime,
  calculateProgressMath,
} from "../utils";

const sessionStrings = STRINGS.home.focus.session;

function FocusSession() {
  const [, forceRender] = useState(0);
  const dispatch = useAppDispatch();

  const { data, loading, focusSessionLoading } = useAppSelector(
    (state) => state.focus,
  );

  const secondsLeft = data ? getRemainingSeconds(data) : 0;

  const totalSeconds = data ? data.plannedDurationMinutes * 60 : 0;

  const isRunning = data?.status === "RUNNING";

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      forceRender((value) => value + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning]);

  const { radius, circumference, strokeDashoffset, knobX, knobY } =
    calculateProgressMath(secondsLeft, totalSeconds);

  useEffect(() => {
    dispatch(checkCurrentSessionRequest());
  }, [dispatch]);

  if (loading || focusSessionLoading) {
    return <Loader />;
  }

  return (
    <div className="relative flex min-h-screen select-none flex-col justify-between bg-[#090713] p-4 font-sans text-white">
      {/* Header */}
      <header className="relative z-20 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Icon icon="jam:leaf" className="h-6 w-6 text-primary-400" />
          <span className="text-lg tracking-tight">{sessionStrings.title}</span>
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

            {/* Track */}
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
              fill="#e9d5ff"
              style={{
                filter: "drop-shadow(0 0 8px #c084fc)",
              }}
            />
          </svg>

          {/* Center */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <Icon
              icon="solar:leaf-bold-duotone"
              className="mb-2 text-2xl text-purple-400"
            />

            <span className="text-xs tracking-[0.25em] text-purple-300">
              {STRINGS.home.focus.setup.focusing}
            </span>

            <h1 className="font-mono text-7xl">{formatTime(secondsLeft)}</h1>

            <p className="text-text-tertiary">
              {sessionStrings.ofLabel} {formatTime(totalSeconds)}
            </p>
          </div>
        </div>

        <div className="mt-10 flex gap-5">
          <button
            type="button"
            // onClick={() => setIsRunning((prev) => !prev)}
            className="rounded-full border border-white/10 bg-white/5 px-8 py-3"
          >
            <div className="flex items-center gap-2">
              <Icon icon={isRunning ? "solar:pause-bold" : "solar:play-bold"} />
              {isRunning
                ? sessionStrings.pauseButton
                : sessionStrings.resumeButton}
            </div>
          </button>

          <button
            type="button"
            className="flex items-center justify-center rounded-full bg-purple-600 px-8 py-3"
          >
            <Icon icon="mdi:stop" className="h-6 w-6" />
            {sessionStrings.finishButton}
          </button>
        </div>
      </main>
    </div>
  );
}

export default FocusSession;
