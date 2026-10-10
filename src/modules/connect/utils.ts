import * as yup from "yup";
import { STRINGS } from "@/common/constants/string";
import { ICONS } from "@/common/constants/icons";
import type {
  CreateGroupFormValues,
  CreatePostFormValues,
  CreateQuestionPayload,
  FilterTabItem,
  MainTabItem,
  StudyGroupItem,
  StudyRoomItem,
  VoteCountItem,
} from "./types";

export {
  getRelativeTime,
  formatCompactRelativeTime as formatCreatedAt,
} from "@/common/utils/dateTime";
export { formatFileSize, getDocumentIcon } from "@/common/utils/file";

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

export const createPostSchema: yup.ObjectSchema<CreatePostFormValues> =
  yup.object({
    title: yup
      .string()
      .required(STRINGS.connect.validation.titleRequired)
      .test(
        "not-empty",
        STRINGS.connect.validation.titleRequired,
        (value) => !!value?.trim(),
      )
      .min(20, STRINGS.connect.validation.titleMin)
      .max(100, STRINGS.connect.validation.titleMax),

    content: yup
      .string()
      .required(STRINGS.connect.validation.contentRequired)
      .test(
        "not-empty",
        STRINGS.connect.validation.contentRequired,
        (value) => !!value?.trim(),
      )
      .min(150, STRINGS.connect.validation.contentMin)
      .max(1000, STRINGS.connect.validation.contentMax),

    image: yup
      .array()
      .of(
        yup.object({
          tempId: yup.string().required(),
          file: yup.mixed<File>().required(),
        }),
      )
      .defined(),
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

    document: yup
      .array()
      .of(
        yup
          .object({
            tempId: yup.string().required(),
            file: yup.mixed<File>().required(),
          })
          .required(),
      )
      .defined(),
    hashtags: yup.array().of(yup.string().required()).default([]),

    pollOptions: yup.array().of(yup.string().defined()).default([]),
  });

export const creatQuestionSchema: yup.ObjectSchema<CreateQuestionPayload> =
  yup.object({
    title: yup
      .string()
      .required(STRINGS.connect.validation.titleRequired)
      .test(
        "not-empty",
        STRINGS.connect.validation.titleRequired,
        (value) => !!value?.trim(),
      )
      .min(10, STRINGS.connect.validation.titleMin)
      .max(100, STRINGS.connect.validation.titleMax),

    content: yup
      .string()
      .required(STRINGS.connect.validation.contentRequired)
      .test(
        "not-empty",
        STRINGS.connect.validation.contentRequired,
        (value) => !!value?.trim(),
      )
      .max(500, STRINGS.connect.validation.contentMax),

    hashtags: yup.array().of(yup.string().required()).default([]),
  });

export const createGroupSchema: yup.ObjectSchema<CreateGroupFormValues> =
  yup.object({
    name: yup
      .string()
      .required(STRINGS.connect.validation.groupNameRequired)
      .test(
        "not-empty",
        STRINGS.connect.validation.groupNameRequired,
        (value) => !!value?.trim(),
      )
      .min(3, STRINGS.connect.validation.groupNameMin)
      .max(80, STRINGS.connect.validation.groupNameMax),

    description: yup
      .string()
      .required(STRINGS.connect.validation.groupDescriptionRequired)
      .test(
        "not-empty",
        STRINGS.connect.validation.groupDescriptionRequired,
        (value) => !!value?.trim(),
      )
      .max(300, STRINGS.connect.validation.groupDescriptionMax),

    color: yup
      .string()
      .oneOf(["PURPLE", "GREEN", "CORAL", "AMBER", "BLUE"])
      .required(),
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
    label: STRINGS.connect.tabs.challenges,
    icon: ICONS.challengeTrophy,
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

// poll Percentage
export function getPollPercentage(
  voteCount: number,
  totalVotes: number,
): number {
  if (totalVotes <= 0) return 0;

  return Math.floor((voteCount / totalVotes) * 100);
}

export function getTotalVotes(options: VoteCountItem[]) {
  return options.reduce((sum, option) => sum + option.voteCount, 0);
}
