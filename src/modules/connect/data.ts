import { STRINGS } from "@/common/constants/string";
import type {
  FilterTabItem,
  MainTabItem,
  Question,
  StudyGroupItem,
  StudyRoomItem,
} from "./types";

export const mainTabsData: MainTabItem[] = [
  {
    label: STRINGS.connect.tabs.posts,
    icon: "solar:document-text-bold",
  },
  {
    label: STRINGS.connect.tabs.questions,
    icon: "solar:chat-round-linear",
  },
  {
    label: STRINGS.connect.tabs.groups,
    icon: "solar:users-group-rounded-linear",
  },
  {
    label: STRINGS.connect.tabs.studyRooms,
    icon: "solar:calendar-linear",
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

export const dummyQuestions: Question[] = [
  {
    id: 1,
    name: "Rohit Kumar",
    category: "SSC CGL",
    subject: "Quant",
    time: "2h ago",
    title: "How I improved 50 marks in Quant",
    description:
      "Sharing my approach that helped me a lot in the last 3 months. Consistency + Smart Practice is the key! 🚀",
    tags: ["#Quant", "#SSC CGL", "#Strategy"],
    type: "Study Tip",
    helpful: "24 found this helpful",
    replies: "18 replies",
  },
  {
    id: 2,
    name: "Rohit Kumar",
    category: "SSC CGL",
    subject: "Quant",
    time: "7h ago",
    title: "How should I prepare Quant for SSC CGL?",
    description:
      "I am struggling with Quant preparation. Can someone share a good strategy or practice plan?",
    tags: ["#Quant", "#SSC CGL", "#Doubt"],
    type: "Doubt",
    helpful: "12 found this helpful",
    replies: "9 replies",
  },
  {
    id: 3,
    name: "Neha Agarwal",
    category: "UPSC",
    subject: "Polity",
    time: "4h ago",
    title: "My 6 Month Strategy for UPSC Prelims",
    description:
      "Sharing my strategy that helped me structure my preparation in the last 6 months. Hope this helps!",
    tags: ["#UPSC", "#Strategy", "#Prelims"],
    type: "Resource",
    helpful: "156 found this helpful",
    replies: "43 replies",
  },
];

