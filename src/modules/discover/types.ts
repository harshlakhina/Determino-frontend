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

export type ExamOption = {
  id: string;
  name: string;
  icon: string;
  iconColor: string;
  isActive: boolean;
  isPopular: boolean;
};

export type ConnectionStatus =
  | "NONE"
  | "PENDING_SENT"
  | "PENDING_RECEIVED"
  | "ACCEPTED";

export type DiscoverData = {
  user: {
    id: string;
    email: string;
  };
  profile: {
    name: string;
    role: string;
    avatar: string;
    bio: string | null;
  };
  exam: {
    id: string;
    name: string;
  };
  connection: {
    status: ConnectionStatus;
    connectionId: string | null;
  };
  totalFocusedMinutes: number;
};

export type DiscoverCardProps = {
  data: DiscoverData;
};

export interface DiscoverListProps {
  searchTypingLoading: boolean;
}

export interface DiscoverHeaderProps {
  setIsSearchTyping: (value: boolean) => void;
}

export type DiscoverRequestPayload = {
  examId?: string;
  sort?: string;
  search?: string;
};

export type DiscoverState = {
  popularExamLoading: boolean;
  popularExams: ExamOption[];
  popularExamError: string | null;

  allExamLoading: boolean;
  allExams: ExamOption[];
  allExamError: string | null;

  discoverLoading: boolean;
  discoverData: DiscoverData[];
  discoverError: string | null;
  pagination: number;
};
