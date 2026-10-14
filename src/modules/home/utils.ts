import { STRINGS } from "@/common/constants/string";
import type { FocusSessionData, HeatMapItem } from "./types";
import { getCorrectedNow } from "./serverTime";

export const durations = STRINGS.home.focus.setup.durations;

export function getRemainingSeconds(session: FocusSessionData) {
  const totalSeconds = session.plannedDurationMinutes * 60;

  const startedTime = new Date(session.startedAt).getTime();

  let elapsedSeconds = 0;

  if (session.status === "RUNNING") {
    const diff = Math.max(getCorrectedNow() - startedTime, 0);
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

export function getDaysOfYear(year: number) {
  const days: Date[] = [];

  const current = new Date(year, 0, 1);
  const last = new Date(year, 11, 31);

  while (current <= last) {
    days.push(new Date(current));
    current.setDate(current.getDate() + 1);
  }

  return days;
}
export function groupIntoWeeks(days: Date[]) {
  const weeks = [];

  let week = [];

  const firstDay = days[0].getDay();

  for (let i = 0; i < firstDay; i++) {
    week.push(null);
  }

  for (const day of days) {
    week.push(day);

    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }

  while (week.length > 0 && week.length < 7) {
    week.push(null);
  }

  if (week.length) {
    weeks.push(week);
  }

  return weeks;
}

export function createActivityMap(data: HeatMapItem[]) {
  const map = new Map<string, number>();

  data.forEach((item) => {
    map.set(item.date, item.studiedMinutes);
  });

  return map;
}

export const HEATMAP_COLORS = [
  "#F3F4F6",
  "#EFEAFF",
  "#DDD0FF",
  "#B69CFF",
  "#7A5AF8",
];

export function getLevel(minutes: number) {
  if (minutes === 0) return 0;
  if (minutes <= 30) return 1;
  if (minutes <= 60) return 2;
  if (minutes <= 120) return 3;
  return 4;
}

export const WEEK_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export function getMonthLabels(weeks: (Date | null)[][]) {
  const labels = [];
  let lastmonth = -1;

  for (const week of weeks) {
    const firstday = week.find(Boolean);

    if (firstday && firstday.getMonth() != lastmonth) {
      lastmonth = firstday.getMonth();
      labels.push(firstday.toLocaleString("default", { month: "short" }));
    } else labels.push("");
  }

  return labels;
}

export const formatClockTime = (dateString: string) => {
  const date = new Date(dateString);

  return date.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
};

export const formatDuration = (minutes: number) => {
  if (!minutes || minutes <= 0) {
    return "0m";
  }

  if (minutes < 60) {
    return `${minutes}m`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (remainingMinutes === 0) {
    return `${hours}h`;
  }

  return `${hours}h ${remainingMinutes}m`;
};

export const formatPausedTime = (seconds: number) => {
  if (!seconds || seconds <= 0) {
    return "0s";
  }

  if (seconds < 60) {
    return `${seconds}s`;
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  if (remainingSeconds === 0) {
    return `${minutes}m`;
  }

  return `${minutes}m ${remainingSeconds}s`;
};

export const getDayLabel = (dateString: string) => {
  const date = new Date(dateString);
  const today = new Date();

  const dateStart = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  );

  const todayStart = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );

  const difference = Math.floor(
    (todayStart.getTime() - dateStart.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (difference === 0) {
    return STRINGS.home.recentSession.today;
  }

  if (difference === 1) {
    return STRINGS.home.recentSession.yesterday;
  }

  if (difference === 2) {
    return STRINGS.home.recentSession.twoDaysAgo;
  }

  return date.toLocaleDateString([], {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export const getTotalMinutes = (startedAt: string, endedAt: string) => {
  const start = new Date(startedAt).getTime();
  const end = new Date(endedAt).getTime();

  if (Number.isNaN(start) || Number.isNaN(end)) {
    return 0;
  }

  return Math.max(0, Math.floor((end - start) / 60000));
};

export function toLocalDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export const formatStudyTime = (minutes: number) => {
  if (minutes < 60) {
    return `${minutes} min`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (remainingMinutes === 0) {
    return `${hours}h`;
  }

  return `${hours}h ${remainingMinutes}m`;
};

export function getGreeting() {
  const greetingStrings = STRINGS.home.greeting;
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 12) return greetingStrings.morning;
  if (hour >= 12 && hour < 17) return greetingStrings.afternoon;
  if (hour >= 17 && hour < 21) return greetingStrings.evening;
  return greetingStrings.night;
}
