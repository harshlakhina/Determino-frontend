import * as yup from "yup";
import { STRINGS } from "@/common/constants/string";
import { ICONS } from "@/common/constants/icons";
import type {
  CreatePostFormValues,
  FilterTabItem,
  MainTabItem,
  StudyGroupItem,
  StudyRoomItem,
} from "./types";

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

export const createPostSchema: yup.ObjectSchema<CreatePostFormValues> =
  yup.object({
    content: yup
      .string()
      .trim()
      .required(STRINGS.connect.validation.contentRequired)
      .max(500, STRINGS.connect.validation.contentMax),

    image: yup.array().of(yup.mixed<File>().required()).defined(),

    link: yup
      .array()
      .of(
        yup
          .string()
          .url(STRINGS.connect.validation.urlInvalid)
          .required(STRINGS.connect.validation.urlRequired),
      )
      .required()
      .default([]),

    document: yup.array().of(yup.mixed<File>().required()).defined(),

    hashtags: yup.array().of(yup.string().required()).default([]),
    pollOptions: yup.array().of(yup.string().required()).default([]),
  });

export const mainTabsData: MainTabItem[] = [
  {
    label: STRINGS.connect.tabs.posts,
    icon: ICONS.documentTextBold,
  },
  {
    label: STRINGS.connect.tabs.questions,
    icon: ICONS.discuss,
  },
  {
    label: STRINGS.connect.tabs.groups,
    icon: ICONS.usersGroupLinear,
  },
  {
    label: STRINGS.connect.tabs.studyRooms,
    icon: ICONS.calendar,
  },
];

export const filterTabsData: FilterTabItem[] = [
  {
    label: STRINGS.connect.filters.forYou,
  },
  {
    label: STRINGS.connect.filters.following,
  },
  {
    label: STRINGS.connect.filters.trending,
  },
];

export const studyRoomsData: StudyRoomItem[] = [
  {
    name: "Quant Focus Room",
    category: "SSC CGL · PYQ Practice",
    students: "243 aspirants studying",
    count: "243",
    live: true,
  },
  {
    name: "Reasoning Practice",
    category: "All Topics Discussion",
    students: "178 aspirants studying",
    count: "178",
    live: false,
  },
  {
    name: "Current Affairs Hour",
    category: "Daily News & MCQs",
    students: "126 aspirants studying",
    count: "126",
    live: false,
  },
];

export const studyGroupsData: StudyGroupItem[] = [
  {
    name: "SSC CGL Warriors",
    members: "12.4K Members",
  },
  {
    name: "UPSC 2027 Aspirants",
    members: "8.7K Members",
  },
  {
    name: "Banking Preparation",
    members: "6.1K Members",
  },
];

export const trendingTopicsData: string[] = [
  "Quantitative Aptitude",
  "Current Affairs",
  "SSC CGL Strategy",
  "Polity",
  "Time Management",
];

export function formatCreatedAt(createdAt: string | undefined): string {
  if (!createdAt) return "";

  const date = new Date(createdAt);

  const diff = Math.max(0, Date.now() - date.getTime());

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
}

// poll Percentage
export function getPollPercentage(
  voteCount: number,
  totalVotes: number,
): number {
  if (totalVotes <= 0) return 0;

  return Math.floor((voteCount / totalVotes) * 100);
}

export function getTotalVotes(options: { voteCount: number }[]) {
  return options.reduce((sum, option) => sum + option.voteCount, 0);
}
