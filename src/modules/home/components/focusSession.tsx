import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { useLocation } from "react-router-dom";
import CurrentTime from "@/common/components/currentTime";
import { STRINGS } from "@/common/constants/string";

const sessionStrings = STRINGS.home.focus.session;

function FocusSession() {
  const location = useLocation();

  const initialDurationMinutes = location.state?.duration || 45;
  const initialTotalSeconds = initialDurationMinutes * 60;

  const [totalSeconds] = useState(initialTotalSeconds);
  const [secondsLeft, setSecondsLeft] = useState(initialTotalSeconds);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning]);

  // Format MM:SS
  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;

    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  // Circle Math
  const radius = 150;
  const circumference = 2 * Math.PI * radius;
  const progress = totalSeconds > 0 ? secondsLeft / totalSeconds : 0;
  const strokeDashoffset = circumference * (1 - progress);

  // Knob Position
  const angleInDegrees = -90 + progress * 360;
  const angleInRadians = (angleInDegrees * Math.PI) / 180;
  const knobX = 180 + radius * Math.cos(angleInRadians);
  const knobY = 180 + radius * Math.sin(angleInRadians);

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
            onClick={() => setIsRunning((prev) => !prev)}
            className="rounded-full border border-white/10 bg-white/5 px-8 py-3"
          >
            <div className="flex items-center gap-2">
              <Icon icon={isRunning ? "solar:pause-bold" : "solar:play-bold"} />
              {isRunning ? sessionStrings.pauseButton : sessionStrings.resumeButton}
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              setIsRunning(false);
              setSecondsLeft(0);
            }}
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
