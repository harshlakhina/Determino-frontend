import { STRINGS } from "@/common/constants/string";

// Temporary offset to compensate for backend timezone lag (+5:30 IST)
const BACKEND_TIME_OFFSET_MS = 5.5 * 60 * 60 * 1000;

/**
 * Formats a given timestamp/date string to human readable relative time (e.g. "5 minutes ago", "2 hours ago")
 */
export const getRelativeTime = (date: string | number | Date): string => {
  const createdAt = new Date(date).getTime() + BACKEND_TIME_OFFSET_MS;
  const now = Date.now();

  const difference = Math.max(0, now - createdAt);

  const seconds = Math.floor(difference / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  const { relativeTime } = STRINGS.connect;

  if (seconds < 60) {
    return relativeTime.justNow;
  }

  if (minutes < 60) {
    return minutes === 1
      ? relativeTime.minuteAgo
      : `${minutes} ${relativeTime.minutesAgo}`;
  }

  if (hours < 24) {
    return hours === 1
      ? relativeTime.hourAgo
      : `${hours} ${relativeTime.hoursAgo}`;
  }

  if (days < 7) {
    return days === 1 ? relativeTime.dayAgo : `${days} ${relativeTime.daysAgo}`;
  }

  return new Date(createdAt).toLocaleDateString();
};

/**
 * Formats a given timestamp/date string into compact relative time (e.g. "5m ago", "2h ago")
 */
export const formatCompactRelativeTime = (
  createdAt: string | number | Date | undefined,
): string => {
  if (!createdAt) return "";

  const date = new Date(createdAt);
  const diff = Math.max(0, Date.now() - (date.getTime() + BACKEND_TIME_OFFSET_MS));

  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const weeks = Math.floor(days / 7);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  const { relativeTime } = STRINGS.connect.insights;

  if (seconds < 60) {
    return relativeTime.justNow;
  }

  if (minutes < 60) {
    return `${minutes}${relativeTime.minuteAgo}`;
  }

  if (hours < 24) {
    return `${hours}${relativeTime.hourAgo}`;
  }

  if (days < 7) {
    return `${days}${relativeTime.dayAgo}`;
  }

  if (weeks < 5) {
    return `${weeks}${relativeTime.weekAgo}`;
  }

  if (months < 12) {
    return `${months}${relativeTime.monthAgo}`;
  }

  return `${years}${relativeTime.yearAgo}`;
};
