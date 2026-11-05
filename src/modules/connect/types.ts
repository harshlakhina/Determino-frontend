export interface PaginationState {
  page: number;
  limit: number;
  hasMore: boolean;
  loading: boolean;
  loadMoreLoading: boolean;
}

export type GroupColor = "PURPLE" | "GREEN" | "CORAL" | "AMBER" | "BLUE";

export interface CreateGroupPayload {
  name: string;
  description?: string;
  color: GroupColor;
}

export interface Group {
  id: string;
  name: string;
  description: string;
  color: GroupColor;
  createdAt: string;
  memberCount: number;
  isJoined: boolean;
  myRole: "ADMIN" | "MEMBER";
  conversationId?: string;
  isPending?: boolean;
}
export interface QuestionAnswerAuthor {
  id: string;
  name: string;
}
export interface QuestionAnswer {
  id: string;
  content: string;
  isAccepted: boolean;
  voteCount: number;
  isVoted: boolean;
  createdAt: string;
  author: QuestionAnswerAuthor;
  isPending?: boolean;
}

export type CreateQuestionAnswerFailurePayload = {
  questionId: string;
  error: string;
};

export type CreatePostAttachmentFile = {
  tempId: string;
  file: File;
};

export type CreatePostFormValues = {
  title: string;
  content: string;
  image: CreatePostAttachmentFile[];
  link: string[];
  document: CreatePostAttachmentFile[];
  hashtags: string[];
  pollOptions: string[];
};

export type AttachmentType = "IMAGE" | "DOCUMENT" | "LINK";

export type CreatePostAttachment = {
  type?: AttachmentType;
  uploadId?: string;
  url: string;
};

export type CreatePostPollPayload = {
  options: string[];
};

export type CreatePostPayload = {
  title: string;
  content: string;
  type: string;
  attachments: CreatePostAttachment[];
  hashtags: string[];
  poll?: CreatePostPollPayload;
};

export type AttachmentItem = {
  id: string;
  type: string;
  fileName: string;
  mimeType: string;
  fileSize: string;
  url: string;
};

export type PostAuthor = {
  id: string;
  name: string;
  exam: string;
  avatar: string;
};

export type HashtagSuggestion = {
  id: string;
  name: string;
};

export type PollOption = {
  id: string;
  text: string;
  position: number;
  voteCount: number;
  isSelected: boolean;
};

export type Poll = {
  id: string;
  options: PollOption[];
};

export type Post = {
  id: string;
  title: string;
  content: string;
  type: string;
  createdAt: string;
  author: PostAuthor;
  helpfulCount: number;
  isHelpful: boolean;
  attachments: AttachmentItem[];
  isSaved: boolean;
  replyCount: number;
  hashtags: HashtagSuggestion[];
  poll?: Poll;
  isPending?: boolean;
};

export interface UploadAttachmentUrlPayload {
  tempId: string;
  fileName: string;
  mimeType: string;
  fileSize: number;
  type: AttachmentType;
  file: File;
}

export interface UploadAttachmentUrlResponse {
  uploadUrl: string;
  url?: string;
  attachmentId?: string;
}

export type CreatePostDialogProps = {
  open: boolean;
  onClose: () => void;
};

export type CreatePostDialogHeaderProps = {
  onClose: () => void;
};

export type CreatePostUserSectionProps = {
  userName?: string;
  userRole?: string;
};

export type CreatePostMediaActionsProps = {
  showLink: boolean;
  showDocument: boolean;
  showImage: boolean;
  showPoll: boolean;
  onToggleLink: () => void;
  onSelectImage: () => void;
  onSelectDocument: () => void;
  onTogglePoll: () => void;
};

export type CreatePostPreviewsProps = {
  image: CreatePostAttachmentFile[];
  document: CreatePostAttachmentFile[];
  onRemoveImage: (index: number) => void;
  onRemoveDocument: (index: number) => void;
  showImage: boolean;
  onAddImage: (file: File) => void;
  onAddDocument: (file: File) => void;
  showDocument: boolean;
  uploadAttachmentLoading: Record<string, boolean>;
};

export type CreatePostDialogFooterProps = {
  onClose: () => void;
  loading?: boolean;
};

export interface UploadAttachmentResponse {
  tempId: string;
  uploadId: string;
  storagePath: string;
  uploadUrl: string;
  type: AttachmentType;
}

export interface UploadAttachmentError {
  tempId: string;
  error: string;
}

export interface CommentAuthor {
  id: string;
  name: string;
}

export interface PostComment {
  id: string;
  content: string;
  createdAt: string;
  author: CommentAuthor;
  isLiked: boolean;
  likeCount: number;
  isPending?: boolean;
}

export interface QuestionAuthor {
  id: string;
  name: string;
  exam: string;
  avatar: string;
}

export interface QuestionHashtag {
  id: string;
  name: string;
}

export type ChatMessageStatus = "sending" | "sent" | "failed";
export type ChatMessageDeleteStatus = "deleting" | "deleted";
export type MessageType = "TEXT" | "SYSTEM";
export type SystemEventType = "USER_JOINED" | "USER_LEFT" | "USER_PROMOTED";

export type ChatMessageSender = {
  id: string;
  name: string;
};

export type ChatMessage = {
  id: string;
  type: MessageType;
  content?: string;
  isDeleted?: boolean;
  createdAt: string;
  sender: ChatMessageSender;
  systemEventType?: SystemEventType;

  conversationId: string;
  status?: ChatMessageStatus;
  clientMessageId?: string;
  deleteStatus?: ChatMessageDeleteStatus;
};

export interface Questions {
  id: string;
  title: string;
  content: string;
  type: "QUESTION";
  createdAt: string;

  author: QuestionAuthor;

  upvoteCount: number;
  isUpvoted: boolean;
  isSaved: boolean;

  answerCount: number;
  hasAcceptedAnswer: boolean;

  hashtags?: QuestionHashtag[];

  isPending?: boolean;
}

export type ChallengeType = "HABIT" | "QUIZ";

export type ChallengeGoalType =
  | "STUDY_MINUTES"
  | "ANSWER_QUESTIONS"
  | "ACCEPTED_ANSWERS";

export type ChallengeResetPeriod = "DAILY" | "WEEKLY" | "MONTHLY";

export interface TodayQuiz {
  id: string;
  isAttempted: boolean;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: ChallengeType;
  goalType: ChallengeGoalType | null;
  targetValue: number | null;
  resetPeriod: ChallengeResetPeriod | null;
  isJoined: boolean;
  currentProgress: number;
  isCompleted: boolean;
  todayQuiz: TodayQuiz | null;
}

export interface TrendingTopics {
  id: string;
  name: string;
  postCount: number;
}

export interface TrendingGroups {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  conversationId: string;
}

export type ConnectState = {
  loading: boolean;
  posts: Post[];
  questions: Questions[];
  error: string | null;
  postsPagination: PaginationState;

  helpfulLoading: Record<string, boolean>;
  helpfulSuccess: Record<string, boolean>;
  createPostLoading: boolean;
  createPostData: Post | null;
  createPostError: string | null;
  uploadAttachmentLoading: Record<string, boolean>;
  uploadAttachmentData: UploadAttachmentResponse[];
  uploadAttachmentError: string | null;
  uploadAttachmentFailedTempIds: string[];
  hashtagSuggestionLoading: boolean;
  hashtagSuggestions: HashtagSuggestion[];
  hashtagSuggestionError: string | null;
  getCommentsLoading: boolean;
  comments: PostComment[];
  getCommentsError: string | null;
  pageComments: number;
  commentsLimit: number;
  hasMoreComments: boolean;
  loadMoreCommentsLoading: boolean;
  createCommentLoading: boolean;
  createCommentData: PostComment | null;
  createCommentError: string | null;
  postPollVoteLoading: boolean;
  postPollVoteError: string | null;

  //Questions
  createQuestionLoading: boolean;
  createQuestionData: boolean;
  createQuestionError: string | null;

  getAllQuestionsLoading: boolean;
  getAllQuestionsData: Questions[];
  getAllQuestionsError: string | null;
  questionsPagination: PaginationState;

  getQuestionDetailData: Questions | null;
  getQuestionDetailLoading: boolean;
  getQuestionDetailError: string | null;

  questionAnswersPagination: PaginationState;

  questionVoteLoading: Record<string, boolean>;
  answerVoteLoading: Record<string, boolean>;

  createQuestionAnswerLoading: boolean;
  createQuestionAnswerData: QuestionAnswer | null;
  createQuestionAnswerError: string | null;

  getQuestionAnswersLoading: boolean;
  getQuestionAnswersData: QuestionAnswer[];
  getQuestionAnswersError: string | null;
  previousQuestionAnswers: QuestionAnswer[] | null;

  acceptAnswerLoading: boolean;

  //groups
  getGroupsData: Group[];
  getGroupsLoading: boolean;
  getGroupsError: string | null;
  groupsPagination: PaginationState;

  updateGroupLoading: boolean;
  updateGroupError: string | null;

  promoteGroupMemberLoading: Record<string, boolean>;
  promoteGroupMemberError: Record<string, string | null>;

  joinGroupLoading: Record<string, boolean>;
  joinGroupError: Record<string, string | null>;

  getGroupMembersLoading: boolean;
  loadMoreGroupMembersLoading: boolean;

  getGroupMembersData: GroupMember[];

  groupMembersPage: number;
  hasMoreGroupMembers: boolean;

  getGroupMembersError: string | null;

  leaveGroupLoading: boolean;
  leaveGroupSuccess: boolean;
  leaveGroupError: string | null;

  createGroupLoading: boolean;
  createGroupData: Group | null;
  createGroupError: string | null;

  groupChatDetailLoading: boolean;
  groupChatDetailData: Group | undefined;
  groupChatDetailError: string | null;

  getActiveGroupMembersData: GetActiveGroupMembers[] | null;
  getActiveGroupMembersLoading: boolean;
  getActiveGroupMembersError: string | null;

  getAllChatMessagesLoading: boolean;
  getAllChatMessagesData: ChatMessage[];
  getAllChatMessagesError: string | null;

  hasMoreChatMessages: boolean;
  getMoreChatMessagesLoading: boolean;

  getChallengesLoading: boolean;
  getChallengesData: Challenge[] | [];
  getChallengesError: string | null;

  joinChallengeLoading: Record<string, boolean>;
  joinChallengeError: Record<string, string | null>;

  getTodayLeaderboardLoading: boolean;
  getTodayLeaderboardData: TodayLeaderboard | null;
  getTodayLeaderboardError: string | null;

  getQuizQuestionsLoading: boolean;
  getQuizQuestionsData: QuizData | null;
  getQuizQuestionsError: string | null;

  submitDailyGkQuizLoading: boolean;
  submitDailyGkQuizData: SubmitDailyGkQuizResponse | null;
  submitDailyGkQuizError: string | null;

  getQuizResultLoading: boolean;
  getQuizResultData: QuizResult | null;
  getQuizResultError: string | null;

  getTrendingTopicsLoading: boolean;
  getTrendingTopics: TrendingTopics[];
  getTrendingTopicsError: string | null;

  getTrendingGroupsLoading: boolean;
  getTrendingGroups: TrendingGroups[];
  getTrendingGroupsError: string | null;

  joinTrendingGroupLoading: Record<string, boolean>;
  joinedTrendingGroupIds: string[];
};

export interface PostCardProps {
  post: Post;
}

export interface CreatePostProps {
  onClick?: () => void;
}

export type CreatePostTagsProps = {
  hashtags: string[];
  onAdd: (hashtag: string) => void;
  onRemove: (index: number) => void;
};

export type MainTabItem = {
  label: string;
  icon: string;
};

export type FilterTabItem = {
  label: string;
};

export type StudyRoomItem = {
  name: string;
  category: string;
  students: string;
  count: string;
  live: boolean;
};

export type StudyGroupItem = {
  name: string;
  members: string;
};

export interface CreatePostLinkInputProps {
  links: string[];
  onAdd: (url: string) => void;
  onRemove: (index: number) => void;
}

export interface Insight {
  id: string;
  authorName: string;
  authorColor: string;
  createdAt: string;
  content: string;
  isDeleted?: boolean;
  isPending?: boolean;
  isLike: boolean;
  likeCount: number;
}

export interface InsightItemProps {
  insight: Insight;
}

export interface InsightInputProps {
  postId: string;
}

export interface InsightDrawerProps {
  onClose: () => void;
  post: Post;
}

export type CreatePostPollProps = {
  options: string[];
  onAddOption: () => void;
  onChangeOption: (index: number, value: string) => void;
  onRemoveOption: (index: number) => void;
};

export interface PostPollVotePayload {
  postId: string;
  optionId: string;
}

export interface PostPollVoteFailure {
  postId: string;
  optionId: string;
  error: string;
}

export interface PostActionsLabels {
  helpful: string;
  insights: string;
  saved: string;
  save: string;
  share: string;
}

export interface PostActionsProps {
  post: Post;
  labels: PostActionsLabels;
  onHelpful: () => void;
  onInsights: () => void;
  onSave: () => void;
  helpfulLoading: boolean;
}

export interface PostContentProps {
  title: string;
  content: string;
  seeMoreLabel: string;
  seeLessLabel: string;
}

export interface PostDocumentsProps {
  documents: AttachmentItem[];
  openLabel: string;
}

export interface PostImagesProps {
  images: AttachmentItem[];
  goToImageLabel: string;
}

export interface PostLinksProps {
  links: AttachmentItem[];
}

export interface PostPollProps {
  poll: Poll;
  onVote: (optionId: string) => void;
}

export interface PostHashtagsProps {
  hashtags?: HashtagSuggestion[];
}

export interface PostHeaderProps {
  post: Post;
}

export interface PendingPostProps {
  name: string;
}

export type CreatePostContentInputProps = {
  content: string;
};

export interface HelpfulToastProps {
  onClose: () => void;
}

export type QuestionsHeaderProps = {
  onAskQuestion?: () => void;
};

export type CreateQuestionFormValues = {
  title: string;
  content: string;
  hashtags: string[];
};

export type CreateQuestionPayload = {
  title: string;
  content: string;
  hashtags: string[];
};

export interface QuestionsListProps {
  isCreateQuestionOpen: boolean;
  onCloseCreateQuestion: () => void;
}

export type CreateQuestionDialogProps = {
  open: boolean;
  onClose: () => void;
};

export type CreateQuestionDialogHeaderProps = {
  onClose: () => void;
};

export type QuestionsFormValues = {
  search: string;
};

export type CreateQuestionDialogFooterProps = {
  onClose: () => void;
  loading?: boolean;
};

export type ConnectTabsProps = {
  activeMainTab: string;
  setActiveMainTab: (tab: string) => void;

  setGroupActiveTab: (tab: GroupTab) => void;
  groupsActiveTab: GroupTab;
};

export type QuestionCardProps = {
  question: Questions;
};

export type PendingQuestionProps = {
  name?: string;
};

export type QuestionAnswerFormValues = {
  answer: string;
};

export interface CreateQuestionAnswerPayload {
  questionId: string;
  content: string;
}

export interface ConnectLayoutProps {
  activeMainTab: string;
  setActiveMainTab: (tab: string) => void;

  groupsActiveTab: GroupTab;
  setGroupActiveTab: (tab: GroupTab) => void;
}

export type GroupsFormValues = {
  search: string;
};

export type GroupsHeaderProps = {
  onCreateGroup: () => void;
  groupsActiveTab: GroupTab;
};

export type GroupListProps = {
  isCreateGroupOpen: boolean;
  onCloseCreateGroups: () => void;

  groupsActiveTab: string;
  setGroupActiveTab: (tab: GroupTab) => void;
};

export type GroupTab = "my_groups" | "discover";

export interface GroupsTabsProps {
  activeTab: string;
  onTabChange: (tab: GroupTab) => void;
}

export interface CreateGroupDialogProps {
  open: boolean;
  onClose: () => void;
}

export interface CreateGroupFormValues {
  name: string;
  description: string;
  color: GroupColor;
}

export interface CreateGroupDialogHeaderProps {
  onClose: () => void;
}

export interface CreateGroupDialogFooterProps {
  onClose: () => void;
  disabled?: boolean;
  loading: boolean;
}

export interface GroupCardProps {
  group: Group;
}

export interface ChatInputProps {
  conversationId: string | undefined;
}

export interface ChatFormValues {
  content: string;
}

export interface ChatMessagesProps {
  messages: ChatMessage[];
  currentUserId?: string;
  isLoading: boolean;
  conversationId?: string;
  hasMoreChatMessages: boolean;
  getMoreChatMessagesLoading: boolean;
}

export interface ChatMessageProps {
  message: ChatMessage;
  isOwn: boolean;
  conversationId?: string;
}

export interface GroupChatHeaderGroup {
  id: string;
  name?: string;
  memberCount?: number;
  color?: GroupColor;
}

export interface GroupChatHeaderProps {
  group?: GroupChatHeaderGroup;
  onViewMembers: () => void;
}

export interface OnlineUser {
  id: string;
  name: string;
  role: string;
  color: string;
}

export interface StudyCreatorTypingProps {
  isVisible: boolean;
  userName: string;
}

export interface PendingQuestionAnswerCardProps {
  content: string;
}

export interface QuestionAnswerCardProps {
  answer: QuestionAnswer;
  canAccept: boolean;
}

export interface DeleteMessageDialogProps {
  onCancel: () => void;
  onConfirm: () => void;
}

export interface TypingUserData {
  userId: string;
  name: string;
}

export interface SendMessageErrorPayload {
  messageId?: string;
}

export interface SendMessageResponse {
  success: boolean;
  messageId?: string;
}

export interface DeleteMessageErrorPayload {
  messageId?: string;
}

export interface MessageDeletedPayload {
  id: string;
  isDeleted: boolean;
}

export interface GroupTabItem {
  id: GroupTab;
  label: string;
}

export interface VoteCountItem {
  voteCount: number;
}

export interface PaginationPayload {
  page: number;
  limit: number;
}

export interface LoadMoreCommentsPayload {
  postId: string;
  page: number;
  limit: number;
}

export interface CreatePostCommentPayload {
  id: string;
  comment: string;
}

export interface LoadMoreQuestionAnswersPayload {
  questionId: string;
  page: number;
  limit: number;
}

export interface JoinGroupFailurePayload {
  groupId: string;
  error: string;
}

export interface GetChatMessagesRequestPayload {
  conversationId: string;
  limit: number;
  before: string;
}

export interface LoadMoreChatMessagesSuccessPayload {
  messages: ChatMessage[];
  hasMore: boolean;
}

export interface UpdateChatMessageStatusPayload {
  messageId: string;
  status: ChatMessageStatus;
}

export interface ReplaceOptimisticMessagePayload {
  temporaryMessageId: string;
  realMessageId: string;
}

export type GroupLeaveToastProps = {
  groupName: string;
};

export interface DailyGkQuizProps {
  challenges: Challenge[];
}

export interface DailyHabitsProps {
  challenges: Challenge[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
}

export interface QuizData {
  id: string;
  title: string;
  quizDate: string;
  isAttempted: boolean;
  questions: QuizQuestion[];
}

export interface QuizProgress {
  quizId: string;
  currentQuestionIndex: number;
  answers: Record<string, string>;
}

export interface UseQuizProgressProps {
  quizId: string;
  questions: QuizQuestion[];
}

export interface SubmitDailyGkQuizResponse {
  attemptId: string;
  quizId: string;
  score: number;
  totalQuestions: number;
  submittedAt: string;
}

export interface SubmitDailyGkQuizAnswer {
  questionId: string;
  selectedOption: string;
}

export interface SubmitDailyGkQuizPayload {
  quizId: string;
  answers: SubmitDailyGkQuizAnswer[];
}

export interface TodayLeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  score: number;
  totalQuestions: number;
  submittedAt: string;
}

export interface TodayLeaderboard {
  leaderboard: TodayLeaderboardEntry[];
  myEntry: TodayLeaderboardEntry | null;
}

export interface QuizResultAnswer {
  questionId: string;
  question: string;
  options: string[];
  selectedOption: string;
  correctOption: string;
  isCorrect: boolean;
}

export interface QuizResult {
  attemptId: string;
  quizId: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  submittedAt: string;
  answers: QuizResultAnswer[];
}

export interface DailyGkQuizResultOverviewProps {
  score: number;
  totalQuestions: number;
  percentage: number;
  submittedAt: string;
}

export interface DailyGkQuizResultQuestionProps {
  questionNumber: number;
  totalQuestions: number;
  question: string;
  options: string[];
  selectedOption: string;
  correctOption: string;
  isCorrect: boolean;
  answers: {
    questionId: string;
    isCorrect: boolean;
  }[];
  onPrevious: () => void;
  onNext: () => void;
  onQuestionChange: (index: number) => void;
}

export type GroupMemberRole = "ADMIN" | "MEMBER";

export interface GroupMember {
  id: string;
  name: string;
  role: GroupMemberRole;
}

export interface GroupMembersDialogProps {
  open: boolean;
  onClose: () => void;
  members: GroupMember[];
  loading: boolean;
  group?: Group;
  currentUserId?: string;
  loadMoreLoading: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
}

export interface GroupEditFormValues {
  name: string;
  description: string;
}

export interface GroupEditFormProps {
  onCancel: () => void;
  onSubmit: (values: GroupEditFormValues) => void;
  loading?: boolean;
}

export interface UpdateGroupPayload {
  groupId: string;
  name: string;
  description: string;
}

export interface GetActiveGroupMembers {
  id: string;
  firstName: string;
  lastName: string;
  avatar: string | null;
  role: GroupMemberRole;
}
