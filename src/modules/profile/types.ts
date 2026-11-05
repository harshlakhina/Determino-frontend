import type { MouseEventHandler } from "react";
import type { UseFormReturn } from "react-hook-form";
import type {
  PaginationState,
  PaginationPayload,
  Post,
  PostComment,
  CreatePostCommentPayload,
  LoadMoreCommentsPayload,
  InsightDrawerProps,
  InsightInputProps,
  InsightItemProps,
  PostCardProps,
  PostHeaderProps,
  PostContentProps,
  PostHashtagsProps,
  PostImagesProps,
  PostDocumentsProps,
  PostLinksProps,
  PostPollProps,
  PostActionsProps,
  Questions,
  QuestionCardProps,
  QuestionsListProps,
  QuestionAuthor,
  QuestionHashtag,
} from "@/modules/connect/types";

export type {
  PaginationState,
  PaginationPayload,
  Post,
  PostComment,
  CreatePostCommentPayload,
  LoadMoreCommentsPayload,
  InsightDrawerProps,
  InsightInputProps,
  InsightItemProps,
  PostCardProps,
  PostHeaderProps,
  PostContentProps,
  PostHashtagsProps,
  PostImagesProps,
  PostDocumentsProps,
  PostLinksProps,
  PostPollProps,
  PostActionsProps,
  Questions,
  QuestionCardProps,
  QuestionsListProps,
  QuestionAuthor,
  QuestionHashtag,
};

export type ProfilePostCardProps = PostCardProps;
export type ProfilePostHeaderProps = PostHeaderProps;
export type ProfilePostContentProps = PostContentProps;
export type ProfilePostHashtagsProps = PostHashtagsProps;
export type ProfilePostImagesProps = PostImagesProps;
export type ProfilePostDocumentsProps = PostDocumentsProps;
export type ProfilePostLinksProps = PostLinksProps;
export type ProfilePostPollProps = PostPollProps;
export type ProfilePostActionsProps = PostActionsProps;

export interface EditProfileFormValues {
  firstName: string;
  lastName: string;
  bio: string | null;
}

export type EmptyPostStateProps = {
  title?: string;
  description?: string;
};

export type EmptyQuestionStateProps = {
  title?: string;
  description?: string;
};

export const profileTabs = [, "My Questions", "My Posts", "Saved"] as const;

export type ProfileTab = (typeof profileTabs)[number];

export interface SignOutDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export type ProfileHeaderProps = {
  profile: ProfileData;
  onEditProfile: () => void;
};

export type EditProfileDialogProps = {
  open: boolean;
  onClose: () => void;
  methods: UseFormReturn<EditProfileFormValues>;
  onSubmit: (data: EditProfileFormValues) => void;
  isUpdateProfileLoading: boolean;
};

export type ProfileNetworkCardProps = {
  requestsCount: number;
  prepMatesCount: number;
  onOpenRequests: () => void;
  onOpenPrepMates: () => void;
};

export type RowProps = {
  icon: string;
  title: string;
  subtitle: string;
  count: number;
  onClick: () => void;
};

export type ProfileData = {
  id: string;
  email: string;
  createdAt: string;
  isEmailVerified: boolean;
  profile: {
    firstName: string;
    lastName: string;
    role: string;
    bio: string | null;
    avatar: string | null;
    exam: {
      id: string;
      name: string;
    };
  };
  stats: {
    totalStudyMinutes: number;
    totalPosts: number;
    totalDoubts: number;
    totalPrepMates: number;
  };
};

export type UpdateProfileData = {
  id: string;
  email: string;
  createdAt: string;
  profile: {
    firstName: string;
    lastName: string;
    role: string;
    bio: string | null;
    avatar: string | null;
    exam: {
      id: string;
      name: string;
    };
  };
};

export interface ProfileAvatarUploaderProps {
  avatar?: string | null;
  fullName: string;
  initials: string;
}

export interface PublicProfileAboutCardProps {
  publicProfile: PublicProfileData;
}

export interface ProfileStatsCardProps {
  profile: ProfileData;
}

export interface ProfileCropDialogProps {
  image: string;
  open: boolean;
  onClose: () => void;
  onCropComplete: (file: File) => void;
  loading: boolean;
}

export interface CroppedAreaPixels {
  width: number;
  height: number;
  x: number;
  y: number;
}

export interface UploadAvatarRequest {
  mimeType: string;
  fileName: string;
  fileSize: number;
}

export interface UploadAvatar {
  uploadId: string;
  uploadUrl: string;
}

export interface UploadAvatarConfirmRequest {
  uploadId: string;
  uploadUrl: string;
  file: File;
}
export interface PrepMateUser {
  id: string;
  name: string;
  avatar: string | null;
  role: string;
}

export interface PrepMate {
  connectionId: string;
  user: PrepMateUser;
  connectedAt: string;
}

export type PrepMatesCardProps = {
  prepMates: PrepMate[];
  onViewAll: MouseEventHandler<HTMLButtonElement>;
};

export interface PrepMatesDialogProps {
  open: boolean;
  onClose: () => void;
  prepMates: PrepMate[];
  loadMoreLoading: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
}

export interface ProfileAvatarPreviewDialogProps {
  open: boolean;
  onClose: () => void;
  avatar?: string | null;
  fullName: string;
  initials: string;
}

export interface RequesterUser {
  id: string;
  name: string;
  avatar: string | null;
  role: string;
}

export interface PendingRequestData {
  connectionId: string;
  requester: RequesterUser;
  createdAt: string;
}

export interface PrepMateRequestCardProps {
  pendingRequests: PendingRequestData[];
  onViewAll: MouseEventHandler<HTMLButtonElement>;
}

export interface PrepMateRequestsDialogProps {
  open: boolean;
  onClose: () => void;
  pendingRequests: PendingRequestData[];
  loadMoreLoading: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
}

export type ChatSidebarProps = {
  selectedConversationId: string | null;
  onSelectConversation: (conversationId: string) => void;
  isLoading: boolean;
  friends: FriendsData[];
  hasMore: boolean;
  isLoadingMore: boolean;
  onLoadMore: () => void;
  onBack: () => void;
};

export interface FriendsData {
  conversationId: string;
  user: {
    id: string;
    firstName: string;
    lastName: string;
    avatar: string | null;
  };
  lastMessage: {
    id: string;
    content: string;
    createdAt: string;
    isDeleted: boolean;
    type?: string;
  } | null;

  unreadCount: number;
}

export interface FriendsDataPagination {
  hasMore: boolean;
  nextCursor: {
    lastActivityAt: string;
    conversationId: string;
  } | null;
}

export type GetDirectChatsRequest = {
  limit?: number;
  lastActivityAt?: string;
  conversationId?: string;
};

export interface ChatWindowComponentProps {
  friends: FriendsData[];
  selectedConversationId: string | null;
  onBack: () => void;
}

export interface PublicProfileData {
  id: string;
  createdAt: string;
  profile: {
    firstName: string;
    lastName: string;
    role: string;
    bio: string | null;
    avatar: string | null;
    exam: {
      id: string;
      name: string;
    } | null;
  };
  stats: {
    totalStudyMinutes: number;
    totalPosts: number;
    totalDoubts: number;
    totalPrepMates: number;
  };
  connection: {
    status: string;
    connectionId: string;
  };
}

export interface PublicProfileCardProps {
  publicProfile: PublicProfileData;
  isLoading?: boolean;
  onAddPrepMate?: () => void;
}

export type ProfileAboutCardProps = {
  profileData: ProfileData;
};

export interface ProfileState {
  profile: ProfileData | null;
  profileLoading: boolean;
  profileError: string | null;

  publicProfile: PublicProfileData | null;
  publicProfileLoading: boolean;
  publicProfileError: string | null;

  updateProfileLoading: boolean;
  updateProfileError: string | null;

  avatarUploadLoading: boolean;
  avatarUploadError: string | null;
  avatarUpload: UploadAvatar | null;

  avatarUploadConfrimLoading: boolean;
  avatarUploadConfirm: string | null;
  avatarUploadConfirmError: string | null;

  prepmates: PrepMate[];
  prepmatesLoading: boolean;
  loadMoreprepmatesLoading: boolean;
  prepmatesPage: number;
  hasMoreprepmates: boolean;
  prepmatesError: string | null;

  pendingRequests: PendingRequestData[];
  pendingRequestLoading: boolean;
  loadMorePendingRequestsLoading: boolean;
  pendingRequestsPage: number;
  hasMorePendingRequests: boolean;
  pendingRequestError: string | null;

  acceptConnectionLoading: Record<string, boolean>;
  acceptConnectionData: Record<string, boolean>;
  acceptConnectionError: Record<string, string | null>;

  declineConnectionLoading: Record<string, boolean>;
  declineConnectionData: Record<string, boolean>;
  declineConnectionError: Record<string, string | null>;

  sendConnectionRequestLoading: Record<string, boolean>;
  sendConnectionRequestData: Record<string, boolean>;
  sendConnectionRequestError: Record<string, string | null>;

  friends: FriendsData[];
  friendsLoading: boolean;
  friendsLoadingMore: boolean;
  friendsError: string | null;
  friendsHasMore: boolean;
  friendsNextCursor: FriendsDataPagination["nextCursor"];

  posts: Post[];
  postsPagination: PaginationState;
  error: string | null;
  helpfulLoading: Record<string, boolean>;
  helpfulSuccess: Record<string, boolean>;

  comments: PostComment[];
  getCommentsLoading: boolean;
  getCommentsError: string | null;
  loadMoreCommentsLoading: boolean;
  createCommentLoading: boolean;
  createCommentError: string | null;
  createCommentData: PostComment | null;
  pageComments: number;
  commentsLimit: number;
  hasMoreComments: boolean;

  questionsPagination: PaginationState;
  getAllQuestionsLoading: boolean;
  getAllQuestionsData: Questions[];
  getAllQuestionsError: string | null;
  questionVoteLoading: Record<string, boolean>;

  savedPosts: Post[];
  savedPostsPagination: PaginationState;
  savedQuestions: Questions[];
  savedQuestionsPagination: PaginationState;

  publicPosts: Post[];
  publicPostsPagination: PaginationState;
  publicQuestions: Questions[];
  publicQuestionsPagination: PaginationState;

  changePasswordLoading: boolean;
  changePasswordData: boolean;
  changePasswordError: null | string;
}

export type SavedTab = "Posts" | "Questions";

export interface GetPublicUserContentPayload {
  userId: string;
  page: number;
  limit: number;
}

export interface ChangePasswordDialogProps {
  open: boolean;
  onClose: () => void;
}

export interface ChangePasswordFormValues {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface SettingsPrivacyDialogProps {
  open: boolean;
  onClose: () => void;
  isEmailVerified: boolean;
}

export interface SettingItemProps {
  icon: string;
  title: string;
  description: string;
  action?: React.ReactNode;
  onClick?: () => void;
  isEmailVerified?: boolean;
}

export interface DeleteAccountDialogProps {
  open: boolean;
  onClose: () => void;
}
