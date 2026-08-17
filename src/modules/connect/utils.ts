import { STRINGS } from "@/common/constants/string";
import { ICONS } from "@/common/constants/icons";

export const getRelativeTime = (date: string): string => {
  const createdAt = new Date(date).getTime();
  const now = Date.now();

  const difference = now - createdAt;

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

  return new Date(date).toLocaleDateString();
};

export const getDisplayName = (
  firstName?: string,
  lastName?: string,
): string => {
  return `${firstName ?? ""} ${lastName ?? ""}`.trim();
};

export const getInitials = (name: string) => {
  return name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
};

export const formatFileSize = (size: string) => {
  const bytes = Number(size);

  if (!bytes || Number.isNaN(bytes)) {
    return "";
  }

  if (bytes < 1024) {
    return `${bytes} B`;
  }

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

export const getDocumentIcon = (mimeType: string): string => {
  if (mimeType === "application/pdf") {
    return ICONS.fileTextBold;
  }

  if (mimeType.includes("word")) {
    return ICONS.fileTextBold;
  }

  if (mimeType.includes("excel") || mimeType.includes("spreadsheet")) {
    return ICONS.fileTextBold;
  }

  return ICONS.fileBold;
};
