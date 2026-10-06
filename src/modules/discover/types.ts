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
  onAcceptConnection: (connectionId: string) => void;
  onSendConnection: (receiverId: string) => void;
  isStatusLoading: boolean;
  isSendLoading: boolean;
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
  page?: number;
  limit?: number;
};

export interface PaginationState {
  page: number;
  limit: number;
  hasMore: boolean;
  loadMoreLoading: boolean;
  totalData: number;
}

export type LoadMoreDiscoverSuccessPayload = {
  data: DiscoverData[];
  page: number;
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
  discoverPagination: PaginationState;

  acceptConnectionLoading: Record<string, boolean>;
  acceptConnectionData: Record<string, boolean>;
  acceptConnectionError: Record<string, string | null>;

  sendConnectionLoading: Record<string, boolean>;
  sendConnectionData: Record<string, boolean>;
  sendConnectionError: Record<string, string | null>;
};
