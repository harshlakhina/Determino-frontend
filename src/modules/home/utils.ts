import type { FocusSessionData } from "./types";

export function getRemainingSeconds(session: FocusSessionData) {
  const totalSeconds = session.plannedDurationMinutes * 60;

  const startedTime = new Date(session.startedAt).getTime();

  let elapsedSeconds = 0;

  if (session.status === "RUNNING") {
    const diff = Math.max(Date.now() - startedTime, 0);
    elapsedSeconds = Math.floor(diff / 1000);
  }

  if (session.status === "PAUSED") {
    const pausedTime = session.pausedAt
      ? new Date(session.pausedAt).getTime()
      : Date.now();

    const diff = Math.max(pausedTime - startedTime, 0);
    elapsedSeconds = Math.floor(diff / 1000);
  }

  const totalPausedSeconds = session.totalPausedSeconds ?? 0;

  const remainingSeconds = totalSeconds - elapsedSeconds + totalPausedSeconds;

  return Math.max(remainingSeconds, 0);
}

export const formatTime = (totalSeconds: number) => {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  }

  return `${minutes.toString().padStart(2, "0")}:${seconds
    .toString()
    .padStart(2, "0")}`;
};

export const calculateProgressMath = (
  secondsLeft: number,
  totalSeconds: number,
  radius: number = 150,
) => {
  const circumference = 2 * Math.PI * radius;

  const progress = totalSeconds > 0 ? secondsLeft / totalSeconds : 0;

  const strokeDashoffset = circumference * (1 - progress);

  const angleInDegrees = -90 + progress * 360;

  const angleInRadians = (angleInDegrees * Math.PI) / 180;

  const knobX = 180 + radius * Math.cos(angleInRadians);

  const knobY = 180 + radius * Math.sin(angleInRadians);

  return {
    radius,
    circumference,
    strokeDashoffset,
    knobX,
    knobY,
  };
};
