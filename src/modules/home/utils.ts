import type { FocusSessionData } from "./types";

export function getRemainingSeconds(session: FocusSessionData) {
  const total = session.plannedDurationMinutes * 60;

  const elapsed = Math.floor(
    (Date.now() - new Date(session.startedAt).getTime()) / 1000,
  );

  return Math.max(total - elapsed + session.totalPausedSeconds, 0);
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

  // Knob Position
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
