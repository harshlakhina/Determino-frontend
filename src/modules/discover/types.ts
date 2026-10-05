export type DiscoverUser = {
  id: number;
  name: string;
  initials: string;
  exam: string;
  quote: string;
  focusedHours: string;
  isOnline: boolean;
  isInGroup: boolean;
};

export type DiscoverCardProps = {
  user: DiscoverUser;
};

export type ExamOption = {
  id: string;
  name: string;
  icon: string;
  iconColor: string;
  isActive: boolean;
  isPopular: boolean;
};

export type DiscoverState = {
  popularExamLoading: boolean;
  popularExams: ExamOption[];
  popularExamError: string | null;

  allExamLoading: boolean;
  allExams: ExamOption[];
  allExamError: string | null;
};
