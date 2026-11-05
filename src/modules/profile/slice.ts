import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  ChangePasswordFormValues,
  CreatePostCommentPayload,
  EditProfileFormValues,
  FriendsData,
  FriendsDataPagination,
  GetDirectChatsRequest,
  GetPublicUserContentPayload,
  LoadMoreCommentsPayload,
  PaginationPayload,
  PendingRequestData,
  Post,
  PostComment,
  PrepMate,
  ProfileData,
  ProfileState,
  PublicProfileData,
  Questions,
  UpdateProfileData,
  UploadAvatar,
  UploadAvatarConfirmRequest,
  UploadAvatarRequest,
} from "./types";

const initialState: ProfileState = {
  profile: null,
  profileLoading: false,
  profileError: null,

  publicProfile: null,
  publicProfileLoading: false,
  publicProfileError: null,

  updateProfileLoading: false,
  updateProfileError: null,

  avatarUploadLoading: false,
  avatarUploadError: null,
  avatarUpload: null,

  avatarUploadConfrimLoading: false,
  avatarUploadConfirm: null,
  avatarUploadConfirmError: null,

  prepmates: [],
  prepmatesLoading: false,
  loadMoreprepmatesLoading: false,
  prepmatesPage: 1,
  hasMoreprepmates: true,
  prepmatesError: null,

  pendingRequests: [],
  pendingRequestLoading: false,
  loadMorePendingRequestsLoading: false,
  pendingRequestsPage: 1,
  hasMorePendingRequests: true,
  pendingRequestError: null,

  acceptConnectionLoading: {},
  acceptConnectionData: {},
  acceptConnectionError: {},

  declineConnectionLoading: {},
  declineConnectionData: {},
  declineConnectionError: {},

  sendConnectionRequestLoading: {},
  sendConnectionRequestData: {},
  sendConnectionRequestError: {},

  friends: [],
  friendsLoading: false,
  friendsLoadingMore: false,
  friendsError: null,
  friendsHasMore: true,
  friendsNextCursor: null,

  posts: [],
  postsPagination: {
    page: 1,
    limit: 10,
    hasMore: true,
    loading: false,
    loadMoreLoading: false,
  },
  error: null,
  helpfulLoading: {},
  helpfulSuccess: {},

  comments: [],
  getCommentsLoading: false,
  getCommentsError: null,
  loadMoreCommentsLoading: false,
  createCommentLoading: false,
  createCommentError: null,
  createCommentData: null,
  pageComments: 1,
  commentsLimit: 10,
  hasMoreComments: true,

  questionsPagination: {
    page: 1,
    limit: 10,
    hasMore: true,
    loading: false,
    loadMoreLoading: false,
  },
  getAllQuestionsLoading: false,
  getAllQuestionsData: [],
  getAllQuestionsError: null,
  questionVoteLoading: {},

  savedPosts: [],
  savedPostsPagination: {
    page: 1,
    limit: 10,
    hasMore: true,
    loading: false,
    loadMoreLoading: false,
  },
  savedQuestions: [],
  savedQuestionsPagination: {
    page: 1,
    limit: 10,
    hasMore: true,
    loading: false,
    loadMoreLoading: false,
  },

  publicPosts: [],
  publicPostsPagination: {
    page: 1,
    limit: 10,
    hasMore: true,
    loading: false,
    loadMoreLoading: false,
  },
  publicQuestions: [],
  publicQuestionsPagination: {
    page: 1,
    limit: 10,
    hasMore: true,
    loading: false,
    loadMoreLoading: false,
  },

  changePasswordLoading: false,
  changePasswordData: false,
  changePasswordError: null,
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    // get profile
    getProfileRequest: (state) => {
      state.profileLoading = true;
      state.profileError = null;
    },
    getProfileSuccess: (state, action: PayloadAction<ProfileData>) => {
      state.profileLoading = false;
      state.profile = action.payload;
    },
    getProfileFailure: (state, action: PayloadAction<string>) => {
      state.profileLoading = false;
      state.profileError = action.payload;
    },

    getPublicProfileRequest: (state, _action: PayloadAction<string>) => {
      state.publicProfileLoading = true;
      state.publicProfileError = null;
    },
    getPublicProfileSuccess: (
      state,
      action: PayloadAction<PublicProfileData>,
    ) => {
      state.publicProfileLoading = false;
      state.publicProfile = action.payload;
    },
    getPublicProfileFailure: (state, action: PayloadAction<string>) => {
      state.publicProfileLoading = false;
      state.publicProfileError = action.payload;
    },

    // Update Profile
    updateProfileRequest: (
      state,
      _action: PayloadAction<EditProfileFormValues>,
    ) => {
      state.updateProfileLoading = true;
      state.updateProfileError = null;
    },

    updateProfileSuccess: (state, action: PayloadAction<UpdateProfileData>) => {
      state.updateProfileLoading = false;
      if (!state.profile) {
        return;
      }

      state.profile.id = action.payload.id;
      state.profile.email = action.payload.email;
      state.profile.createdAt = action.payload.createdAt;

      state.profile.profile = action.payload.profile;
    },

    updateProfileFailure: (state, action: PayloadAction<string>) => {
      state.updateProfileLoading = false;
      state.updateProfileError = action.payload;
    },

    avatarUploadRequest: (
      state,
      _action: PayloadAction<UploadAvatarRequest>,
    ) => {
      state.avatarUploadLoading = true;
      state.avatarUploadError = null;
    },

    avatarUploadSuccess: (state, action: PayloadAction<UploadAvatar>) => {
      state.avatarUploadLoading = false;
      state.avatarUpload = action.payload;
    },

    avatarUploadFailure: (state, action: PayloadAction<string>) => {
      state.avatarUploadLoading = false;
      state.avatarUploadError = action.payload;
    },

    avatarUploadConfirmRequest: (
      state,
      _action: PayloadAction<UploadAvatarConfirmRequest>,
    ) => {
      state.avatarUploadConfrimLoading = true;
      state.avatarUploadConfirmError = null;
    },

    avatarUploadConfirmSuccess: (state, action: PayloadAction<string>) => {
      state.avatarUploadConfrimLoading = false;
      state.avatarUploadConfirm = action.payload;
    },

    avatarUploadConfirmFailure: (state, action: PayloadAction<string>) => {
      state.avatarUploadConfrimLoading = false;
      state.avatarUploadConfirmError = action.payload;
    },

    getAllPrepmatesRequest: (state) => {
      state.prepmatesLoading = true;
      state.prepmatesError = null;
    },
    getAllPrepmatesSuccess: (
      state,
      action: PayloadAction<{
        prepmates: PrepMate[];
        page: number;
        hasMore: boolean;
      }>,
    ) => {
      state.prepmatesLoading = false;
      state.prepmates = action.payload.prepmates;
      state.prepmatesPage = action.payload.page;
      state.hasMoreprepmates = action.payload.hasMore;
    },
    getAllPrepmatesFailure: (state, action: PayloadAction<string>) => {
      state.prepmatesLoading = false;
      state.prepmatesError = action.payload;
    },

    loadMorePrepmatesRequest: (
      state,
      _action: PayloadAction<{ page: number; limit: number }>,
    ) => {
      state.loadMoreprepmatesLoading = true;
      state.prepmatesError = null;
    },
    loadMorePrepmatesSuccess: (
      state,
      action: PayloadAction<{
        prepmates: PrepMate[];
        page: number;
        hasMore: boolean;
      }>,
    ) => {
      state.loadMoreprepmatesLoading = false;
      state.prepmates = [...state.prepmates, ...action.payload.prepmates];
      state.prepmatesPage = action.payload.page;
      state.hasMoreprepmates = action.payload.hasMore;
    },
    loadMorePrepmatesFailure: (state, action: PayloadAction<string>) => {
      state.loadMoreprepmatesLoading = false;
      state.prepmatesError = action.payload;
    },

    getAllPendingRequestsRequest: (state) => {
      state.pendingRequestLoading = true;
      state.pendingRequestError = null;
    },

    getAllPendingRequestsSuccess: (
      state,
      action: PayloadAction<{
        pendingRequests: PendingRequestData[];
        page: number;
        hasMore: boolean;
      }>,
    ) => {
      state.pendingRequestLoading = false;
      state.pendingRequests = action.payload.pendingRequests;
    },

    getAllPendingRequestsFailure: (state, action: PayloadAction<string>) => {
      state.pendingRequestLoading = false;
      state.pendingRequestError = action.payload;
    },

    loadMorePendingRequests: (
      state,
      _action: PayloadAction<{ page: number; limit: number }>,
    ) => {
      state.loadMorePendingRequestsLoading = true;
      state.pendingRequestError = null;
    },
    loadMorePendingRequestsSuccess: (
      state,
      action: PayloadAction<{
        pendingRequests: PendingRequestData[];
        page: number;
        hasMore: boolean;
      }>,
    ) => {
      state.loadMorePendingRequestsLoading = false;
      state.pendingRequests = [
        ...state.pendingRequests,
        ...action.payload.pendingRequests,
      ];
      state.pendingRequestsPage = action.payload.page;
      state.hasMorePendingRequests = action.payload.hasMore;
    },
    loadMorePendingRequestsFailure: (state, action: PayloadAction<string>) => {
      state.loadMorePendingRequestsLoading = false;
      state.pendingRequestError = action.payload;
    },

    acceptConnectionRequest: (state, action: PayloadAction<string>) => {
      const connectionId = action.payload;

      state.acceptConnectionLoading[connectionId] = true;
      state.acceptConnectionError[connectionId] = null;

      // Optimistic UI update
      if (state.publicProfile?.connection.connectionId === connectionId) {
        state.publicProfile.connection.status = "ACCEPTED";
      }
    },
    acceptConnectionSuccess: (state, action: PayloadAction<string>) => {
      const connectionId = action.payload;

      state.acceptConnectionLoading[connectionId] = false;
      state.acceptConnectionData[connectionId] = true;
    },
    acceptConnectionFaliure: (
      state,
      action: PayloadAction<{ error: string; id: string }>,
    ) => {
      const { id, error } = action.payload;

      state.acceptConnectionLoading[id] = false;
      state.acceptConnectionError[id] = error;

      // Rollback optimistic update
      if (state.publicProfile?.connection.connectionId === id) {
        state.publicProfile.connection.status = "PENDING_RECEIVED";
      }
    },

    sendConnectionRequest: (state, action: PayloadAction<string>) => {
      const userId = action.payload;

      state.sendConnectionRequestLoading[userId] = true;
      state.sendConnectionRequestError[userId] = null;

      if (state.publicProfile?.id === userId) {
        state.publicProfile.connection.status = "PENDING_SENT";
      }
    },

    sendConnectionRequestSuccess: (state, action: PayloadAction<string>) => {
      const userId = action.payload;

      state.sendConnectionRequestLoading[userId] = false;
      state.sendConnectionRequestData[userId] = true;
    },

    sendConnectionRequestFailure: (
      state,
      action: PayloadAction<{ error: string; id: string }>,
    ) => {
      const userId = action.payload.id;

      state.sendConnectionRequestLoading[userId] = false;
      state.sendConnectionRequestError[userId] = action.payload.error;

      if (state.publicProfile?.id === userId) {
        state.publicProfile.connection.status = "NONE";
      }
    },
    removePendingRequest: (state, action: PayloadAction<string>) => {
      const connectionId = action.payload;

      state.pendingRequests = state.pendingRequests.filter(
        (request) => request.connectionId != connectionId,
      );

      delete state.acceptConnectionData[connectionId];
      delete state.acceptConnectionLoading[connectionId];
      delete state.acceptConnectionError[connectionId];
    },

    declineConnectionRequest: (state, action: PayloadAction<string>) => {
      state.declineConnectionLoading[action.payload] = true;
      state.declineConnectionError[action.payload] = null;
    },
    declineConnectionSuccess: (state, action: PayloadAction<string>) => {
      const connectionId = action.payload;

      state.declineConnectionLoading[connectionId] = false;
      state.declineConnectionData[connectionId] = true;
    },
    declineConnectionFaliure: (
      state,
      action: PayloadAction<{ error: string; id: string }>,
    ) => {
      const connectionId = action.payload.id;

      state.declineConnectionLoading[connectionId] = true;
      state.declineConnectionError[connectionId] = null;
    },
    removeDeclineRequest: (state, action: PayloadAction<string>) => {
      const connectionId = action.payload;

      state.pendingRequests = state.pendingRequests.filter(
        (request) => request.connectionId != connectionId,
      );

      delete state.declineConnectionData[connectionId];
      delete state.declineConnectionLoading[connectionId];
      delete state.declineConnectionError[connectionId];
    },

    getAllFriendsRequest: (
      state,
      action: PayloadAction<GetDirectChatsRequest>,
    ) => {
      state.friendsError = null;

      if (action.payload.lastActivityAt) {
        state.friendsLoadingMore = true;
      } else {
        state.friendsLoading = true;
      }
    },

    getAllFriendsSuccess: (
      state,
      action: PayloadAction<{
        data: FriendsData[];
        pagination: FriendsDataPagination;
      }>,
    ) => {
      if (state.friendsLoadingMore) {
        state.friends = [...state.friends, ...action.payload.data];
      } else {
        state.friends = action.payload.data;
      }

      state.friendsLoading = false;
      state.friendsLoadingMore = false;

      state.friendsHasMore = action.payload.pagination.hasMore;
      state.friendsNextCursor = action.payload.pagination.nextCursor;
    },

    getAllFriendsFailure: (state, action: PayloadAction<string>) => {
      state.friendsLoading = false;
      state.friendsLoadingMore = false;
      state.friendsError = action.payload;
    },

    markConversationReadRequest: (state, action: PayloadAction<string>) => {
      const friend = state.friends.find(
        (friend) => friend.conversationId === action.payload,
      );
      if (!friend) return;

      friend.unreadCount = 0;
    },

    conversationUpdatedRequest: (state, action: PayloadAction<FriendsData>) => {
      const updatedFriend = action.payload;

      state.friends = [
        updatedFriend,
        ...state.friends.filter(
          (friend) => friend.conversationId !== updatedFriend.conversationId,
        ),
      ];
    },

    // Posts
    getAllPostsRequest: (state) => {
      state.postsPagination.loading = true;
      state.error = null;
    },

    allPostsSuccess: (state, action: PayloadAction<Post[]>) => {
      state.posts = action.payload;

      state.postsPagination.loading = false;
      state.postsPagination.page = 1;

      state.postsPagination.hasMore =
        action.payload.length === state.postsPagination.limit;
    },

    allPostsFailure: (state, action: PayloadAction<string>) => {
      state.postsPagination.loading = false;
      state.error = action.payload;
    },

    loadMorePostsRequest: (
      state,
      _action: PayloadAction<PaginationPayload>,
    ) => {
      state.postsPagination.loadMoreLoading = true;
    },

    loadMorePostsSuccess: (state, action: PayloadAction<Post[]>) => {
      state.postsPagination.loadMoreLoading = false;

      state.posts = [...state.posts, ...action.payload];

      state.postsPagination.page += 1;

      state.postsPagination.hasMore =
        action.payload.length === state.postsPagination.limit;
    },

    loadMorePostsFailure: (state, action: PayloadAction<string>) => {
      state.postsPagination.loadMoreLoading = false;
      state.error = action.payload;
    },

    helpfulRequest: (state, action: PayloadAction<string>) => {
      const postId = action.payload;

      state.helpfulLoading[postId] = true;

      const post = state.posts.find((post) => post.id === postId);
      if (post) {
        post.isHelpful = true;
        post.helpfulCount += 1;
      }

      const savedPost = state.savedPosts.find((p) => p.id === postId);
      if (savedPost) {
        savedPost.isHelpful = true;
        savedPost.helpfulCount += 1;
      }

      const publicPost = state.publicPosts.find((p) => p.id === postId);
      if (publicPost) {
        publicPost.isHelpful = true;
        publicPost.helpfulCount += 1;
      }
    },

    helpfulSuccess: (state, action: PayloadAction<string>) => {
      const postId = action.payload;

      state.helpfulLoading[postId] = false;
      state.helpfulSuccess[postId] = true;
    },
    helpfulFailure: (state, action: PayloadAction<string>) => {
      const postId = action.payload;

      state.helpfulLoading[postId] = false;

      const post = state.posts.find((post) => post.id === postId);
      if (post) {
        post.isHelpful = false;
        post.helpfulCount -= 1;
      }

      const savedPost = state.savedPosts.find((p) => p.id === postId);
      if (savedPost) {
        savedPost.isHelpful = false;
        savedPost.helpfulCount -= 1;
      }

      const publicPost = state.publicPosts.find((p) => p.id === postId);
      if (publicPost) {
        publicPost.isHelpful = false;
        publicPost.helpfulCount -= 1;
      }
    },

    clearHelpfulSuccess: (state, action: PayloadAction<string>) => {
      state.helpfulSuccess[action.payload] = false;
    },

    removeHelpfulRequest: (state, action: PayloadAction<string>) => {
      const post = state.posts.find((post) => post.id === action.payload);
      if (post) {
        post.isHelpful = false;
        post.helpfulCount -= 1;
      }

      const savedPost = state.savedPosts.find((p) => p.id === action.payload);
      if (savedPost) {
        savedPost.isHelpful = false;
        savedPost.helpfulCount -= 1;
      }

      const publicPost = state.publicPosts.find((p) => p.id === action.payload);
      if (publicPost) {
        publicPost.isHelpful = false;
        publicPost.helpfulCount -= 1;
      }
    },

    removeHelpfulFailure: (state, action: PayloadAction<string>) => {
      const post = state.posts.find((post) => post.id === action.payload);
      if (post) {
        post.isHelpful = true;
        post.helpfulCount += 1;
      }

      const savedPost = state.savedPosts.find((p) => p.id === action.payload);
      if (savedPost) {
        savedPost.isHelpful = true;
        savedPost.helpfulCount += 1;
      }

      const publicPost = state.publicPosts.find((p) => p.id === action.payload);
      if (publicPost) {
        publicPost.isHelpful = true;
        publicPost.helpfulCount += 1;
      }
    },

    saveRequest: (state, action: PayloadAction<string>) => {
      const post = state.posts.find((post) => post.id === action.payload);
      if (post) {
        post.isSaved = true;
      }

      const savedPost = state.savedPosts.find((p) => p.id === action.payload);
      if (savedPost) {
        savedPost.isSaved = true;
      }

      const publicPost = state.publicPosts.find((p) => p.id === action.payload);
      if (publicPost) {
        publicPost.isSaved = true;
      }
    },

    saveFailure: (state, action: PayloadAction<string>) => {
      const post = state.posts.find((post) => post.id === action.payload);
      if (post) {
        post.isSaved = false;
      }

      const savedPost = state.savedPosts.find((p) => p.id === action.payload);
      if (savedPost) {
        savedPost.isSaved = false;
      }

      const publicPost = state.publicPosts.find((p) => p.id === action.payload);
      if (publicPost) {
        publicPost.isSaved = false;
      }
    },
    removeSave: (state, action: PayloadAction<string>) => {
      const post = state.posts.find((post) => post.id === action.payload);
      if (post) {
        post.isSaved = false;
      }

      state.savedPosts = state.savedPosts.filter(
        (p) => p.id !== action.payload,
      );

      const publicPost = state.publicPosts.find((p) => p.id === action.payload);
      if (publicPost) {
        publicPost.isSaved = false;
      }
    },
    removeSaveFailure: (state, action: PayloadAction<string>) => {
      const post = state.posts.find((post) => post.id === action.payload);
      if (post) {
        post.isSaved = true;
      }

      const publicPost = state.publicPosts.find((p) => p.id === action.payload);
      if (publicPost) {
        publicPost.isSaved = true;
      }
    },

    // Comments / Insights Reducers
    getAllCommentsRequest: (state, _action: PayloadAction<string>) => {
      state.getCommentsLoading = true;
      state.getCommentsError = null;
    },

    getAllCommentsSuccess: (state, action: PayloadAction<PostComment[]>) => {
      state.getCommentsLoading = false;
      state.comments = action.payload;
      state.pageComments = 1;
      state.hasMoreComments = action.payload.length === state.commentsLimit;
    },

    getAllCommentsFailure: (state, action: PayloadAction<string>) => {
      state.getCommentsLoading = false;
      state.getCommentsError = action.payload;
    },

    loadMoreCommentsRequest: (
      state,
      _action: PayloadAction<LoadMoreCommentsPayload>,
    ) => {
      state.loadMoreCommentsLoading = true;
    },

    loadMoreCommentsSuccess: (state, action: PayloadAction<PostComment[]>) => {
      state.loadMoreCommentsLoading = false;
      state.comments = [...state.comments, ...action.payload];
      state.pageComments += 1;
      state.hasMoreComments = action.payload.length === state.commentsLimit;
    },

    loadMoreCommentsFailure: (state, action: PayloadAction<string>) => {
      state.loadMoreCommentsLoading = false;
      state.getCommentsError = action.payload;
    },

    createPostCommentRequest: (
      state,
      action: PayloadAction<CreatePostCommentPayload>,
    ) => {
      state.createCommentLoading = true;
      state.createCommentError = null;

      const tempComment: PostComment = {
        id: `temp-${Date.now()}`,
        content: action.payload.comment,
        createdAt: new Date().toISOString(),
        author: {
          id: "temp-user",
          name: "You",
        },
        isLiked: false,
        likeCount: 0,
        isPending: true,
      };

      const post = state.posts.find((post) => post.id === action.payload.id);
      if (post) {
        post.replyCount += 1;
      }

      const savedPost = state.savedPosts.find(
        (post) => post.id === action.payload.id,
      );
      if (savedPost) {
        savedPost.replyCount += 1;
      }

      const publicPost = state.publicPosts.find(
        (post) => post.id === action.payload.id,
      );
      if (publicPost) {
        publicPost.replyCount += 1;
      }

      state.comments.unshift(tempComment);
    },
    createPostCommentSuccess: (state, action: PayloadAction<PostComment>) => {
      state.createCommentLoading = false;
      state.createCommentData = action.payload;

      const tempCommentIndex = state.comments.findIndex(
        (comment) => comment.isPending,
      );

      if (tempCommentIndex !== -1) {
        state.comments[tempCommentIndex] = action.payload;
      }
    },
    createPostCommentFailure: (state, action: PayloadAction<string>) => {
      state.createCommentLoading = false;
      state.createCommentError = action.payload;

      state.comments = state.comments.filter((comment) => !comment.isPending);

      const post = state.posts.find((post) => post.id === action.payload);
      if (post) {
        post.replyCount = Math.max(0, post.replyCount - 1);
      }

      const savedPost = state.savedPosts.find(
        (post) => post.id === action.payload,
      );
      if (savedPost) {
        savedPost.replyCount = Math.max(0, savedPost.replyCount - 1);
      }

      const publicPost = state.publicPosts.find(
        (post) => post.id === action.payload,
      );
      if (publicPost) {
        publicPost.replyCount = Math.max(0, publicPost.replyCount - 1);
      }
    },
    likeCommentRequest: (state, action: PayloadAction<string>) => {
      const comment = state.comments.find(
        (comment) => comment.id === action.payload,
      );

      if (!comment) return;
      comment.isLiked = true;
      comment.likeCount += 1;
    },
    likeCommentFailure: (state, action: PayloadAction<string>) => {
      const comment = state.comments.find(
        (comment) => comment.id === action.payload,
      );

      if (!comment) return;

      comment.isLiked = false;
      comment.likeCount -= 1;
    },
    deleteLikeCommentRequest: (state, action: PayloadAction<string>) => {
      const comment = state.comments.find(
        (comment) => comment.id === action.payload,
      );

      if (!comment) return;

      comment.isLiked = false;
      comment.likeCount -= 1;
    },

    deleteLikeCommentFailure: (state, action: PayloadAction<string>) => {
      const comment = state.comments.find(
        (comment) => comment.id === action.payload,
      );

      if (!comment) return;

      comment.isLiked = true;
      comment.likeCount += 1;
    },

    // Questions Reducers
    getAllQuestionsRequest: (state) => {
      state.getAllQuestionsLoading = true;
      state.getAllQuestionsError = null;
      state.questionsPagination.loading = true;
    },

    getAllQuestionsSuccess: (state, action: PayloadAction<Questions[]>) => {
      state.getAllQuestionsLoading = false;
      state.getAllQuestionsData = action.payload;

      state.questionsPagination.loading = false;
      state.questionsPagination.page = 1;

      state.questionsPagination.hasMore =
        action.payload.length === state.questionsPagination.limit;
    },

    getAllQuestionsFailure: (state, action: PayloadAction<string>) => {
      state.getAllQuestionsLoading = false;
      state.getAllQuestionsError = action.payload;

      state.questionsPagination.loading = false;
    },

    loadMoreQuestionsRequest: (
      state,
      _action: PayloadAction<PaginationPayload>,
    ) => {
      state.questionsPagination.loadMoreLoading = true;
    },

    loadMoreQuestionsSuccess: (state, action: PayloadAction<Questions[]>) => {
      state.questionsPagination.loadMoreLoading = false;

      state.getAllQuestionsData = [
        ...state.getAllQuestionsData,
        ...action.payload,
      ];

      state.questionsPagination.page += 1;

      state.questionsPagination.hasMore =
        action.payload.length === state.questionsPagination.limit;
    },

    loadMoreQuestionsFailure: (state, action: PayloadAction<string>) => {
      state.questionsPagination.loadMoreLoading = false;
      state.getAllQuestionsError = action.payload;
    },

    upvoteQuestionRequest: (state, action: PayloadAction<string>) => {
      const questionId = action.payload;

      state.questionVoteLoading[questionId] = true;

      const question = state.getAllQuestionsData.find(
        (question) => question.id === questionId,
      );
      if (question) {
        question.isUpvoted = true;
        question.upvoteCount += 1;
      }

      const savedQuestion = state.savedQuestions.find(
        (question) => question.id === questionId,
      );
      if (savedQuestion) {
        savedQuestion.isUpvoted = true;
        savedQuestion.upvoteCount += 1;
      }

      const publicQuestion = state.publicQuestions.find(
        (question) => question.id === questionId,
      );
      if (publicQuestion) {
        publicQuestion.isUpvoted = true;
        publicQuestion.upvoteCount += 1;
      }
    },

    upvoteQuestionSuccess: (state, action: PayloadAction<string>) => {
      const questionId = action.payload;

      state.questionVoteLoading[questionId] = false;
    },

    upvoteQuestionFailure: (state, action: PayloadAction<string>) => {
      const questionId = action.payload;

      state.questionVoteLoading[questionId] = false;

      const question = state.getAllQuestionsData.find(
        (question) => question.id === questionId,
      );
      if (question) {
        question.isUpvoted = false;
        question.upvoteCount = Math.max(0, question.upvoteCount - 1);
      }

      const savedQuestion = state.savedQuestions.find(
        (question) => question.id === questionId,
      );
      if (savedQuestion) {
        savedQuestion.isUpvoted = false;
        savedQuestion.upvoteCount = Math.max(0, savedQuestion.upvoteCount - 1);
      }

      const publicQuestion = state.publicQuestions.find(
        (question) => question.id === questionId,
      );
      if (publicQuestion) {
        publicQuestion.isUpvoted = false;
        publicQuestion.upvoteCount = Math.max(
          0,
          publicQuestion.upvoteCount - 1,
        );
      }
    },

    dislikeQuestionRequest: (state, action: PayloadAction<string>) => {
      const questionId = action.payload;

      state.questionVoteLoading[questionId] = true;

      const question = state.getAllQuestionsData.find(
        (question) => question.id === questionId,
      );
      if (question) {
        question.isUpvoted = false;
        question.upvoteCount = Math.max(0, question.upvoteCount - 1);
      }

      const savedQuestion = state.savedQuestions.find(
        (question) => question.id === questionId,
      );
      if (savedQuestion) {
        savedQuestion.isUpvoted = false;
        savedQuestion.upvoteCount = Math.max(0, savedQuestion.upvoteCount - 1);
      }

      const publicQuestion = state.publicQuestions.find(
        (question) => question.id === questionId,
      );
      if (publicQuestion) {
        publicQuestion.isUpvoted = false;
        publicQuestion.upvoteCount = Math.max(
          0,
          publicQuestion.upvoteCount - 1,
        );
      }
    },

    dislikeQuestionSuccess: (state, action: PayloadAction<string>) => {
      const questionId = action.payload;

      state.questionVoteLoading[questionId] = false;
    },

    dislikeQuestionFailure: (state, action: PayloadAction<string>) => {
      const questionId = action.payload;

      state.questionVoteLoading[questionId] = false;

      const question = state.getAllQuestionsData.find(
        (question) => question.id === questionId,
      );
      if (question) {
        question.isUpvoted = true;
        question.upvoteCount += 1;
      }

      const savedQuestion = state.savedQuestions.find(
        (question) => question.id === questionId,
      );
      if (savedQuestion) {
        savedQuestion.isUpvoted = true;
        savedQuestion.upvoteCount += 1;
      }

      const publicQuestion = state.publicQuestions.find(
        (question) => question.id === questionId,
      );
      if (publicQuestion) {
        publicQuestion.isUpvoted = true;
        publicQuestion.upvoteCount += 1;
      }
    },

    // Saved Posts Reducers
    getSavedPostsRequest: (state) => {
      state.savedPostsPagination.loading = true;
      state.error = null;
    },

    getSavedPostsSuccess: (state, action: PayloadAction<Post[]>) => {
      state.savedPosts = action.payload;

      state.savedPostsPagination.loading = false;
      state.savedPostsPagination.page = 1;

      state.savedPostsPagination.hasMore =
        action.payload.length === state.savedPostsPagination.limit;
    },

    getSavedPostsFailure: (state, action: PayloadAction<string>) => {
      state.savedPostsPagination.loading = false;
      state.error = action.payload;
    },

    loadMoreSavedPostsRequest: (
      state,
      _action: PayloadAction<PaginationPayload>,
    ) => {
      void _action;
      state.savedPostsPagination.loadMoreLoading = true;
    },

    loadMoreSavedPostsSuccess: (state, action: PayloadAction<Post[]>) => {
      state.savedPostsPagination.loadMoreLoading = false;

      state.savedPosts = [...state.savedPosts, ...action.payload];

      state.savedPostsPagination.page += 1;

      state.savedPostsPagination.hasMore =
        action.payload.length === state.savedPostsPagination.limit;
    },

    loadMoreSavedPostsFailure: (state, action: PayloadAction<string>) => {
      state.savedPostsPagination.loadMoreLoading = false;
      state.error = action.payload;
    },

    // Saved Questions Reducers
    getSavedQuestionsRequest: (state) => {
      state.savedQuestionsPagination.loading = true;
      state.savedQuestionsPagination.page = 1;
      state.getAllQuestionsError = null;
    },

    getSavedQuestionsSuccess: (state, action: PayloadAction<Questions[]>) => {
      state.savedQuestions = action.payload;

      state.savedQuestionsPagination.loading = false;
      state.savedQuestionsPagination.page = 1;

      state.savedQuestionsPagination.hasMore =
        action.payload.length === state.savedQuestionsPagination.limit;
    },

    getSavedQuestionsFailure: (state, action: PayloadAction<string>) => {
      state.savedQuestionsPagination.loading = false;
      state.getAllQuestionsError = action.payload;
    },

    loadMoreSavedQuestionsRequest: (
      state,
      _action: PayloadAction<PaginationPayload>,
    ) => {
      void _action;
      state.savedQuestionsPagination.loadMoreLoading = true;
    },

    loadMoreSavedQuestionsSuccess: (
      state,
      action: PayloadAction<Questions[]>,
    ) => {
      state.savedQuestionsPagination.loadMoreLoading = false;

      state.savedQuestions = [...state.savedQuestions, ...action.payload];

      state.savedQuestionsPagination.page += 1;

      state.savedQuestionsPagination.hasMore =
        action.payload.length === state.savedQuestionsPagination.limit;
    },

    loadMoreSavedQuestionsFailure: (state, action: PayloadAction<string>) => {
      state.savedQuestionsPagination.loadMoreLoading = false;
      state.getAllQuestionsError = action.payload;
    },

    // Public Posts Reducers
    getPublicPostsRequest: (state, _action: PayloadAction<string>) => {
      void _action;
      state.publicPostsPagination.loading = true;
      state.error = null;
    },

    getPublicPostsSuccess: (state, action: PayloadAction<Post[]>) => {
      state.publicPosts = action.payload;

      state.publicPostsPagination.loading = false;
      state.publicPostsPagination.page = 1;

      state.publicPostsPagination.hasMore =
        action.payload.length === state.publicPostsPagination.limit;
    },

    getPublicPostsFailure: (state, action: PayloadAction<string>) => {
      state.publicPostsPagination.loading = false;
      state.error = action.payload;
    },

    loadMorePublicPostsRequest: (
      state,
      _action: PayloadAction<GetPublicUserContentPayload>,
    ) => {
      void _action;
      state.publicPostsPagination.loadMoreLoading = true;
    },

    loadMorePublicPostsSuccess: (state, action: PayloadAction<Post[]>) => {
      state.publicPostsPagination.loadMoreLoading = false;

      state.publicPosts = [...state.publicPosts, ...action.payload];

      state.publicPostsPagination.page += 1;

      state.publicPostsPagination.hasMore =
        action.payload.length === state.publicPostsPagination.limit;
    },

    loadMorePublicPostsFailure: (state, action: PayloadAction<string>) => {
      state.publicPostsPagination.loadMoreLoading = false;
      state.error = action.payload;
    },

    // Public Questions Reducers
    getPublicQuestionsRequest: (state, _action: PayloadAction<string>) => {
      void _action;
      state.publicQuestionsPagination.loading = true;
      state.publicQuestionsPagination.page = 1;
      state.getAllQuestionsError = null;
    },

    getPublicQuestionsSuccess: (state, action: PayloadAction<Questions[]>) => {
      state.publicQuestions = action.payload;

      state.publicQuestionsPagination.loading = false;
      state.publicQuestionsPagination.page = 1;

      state.publicQuestionsPagination.hasMore =
        action.payload.length === state.publicQuestionsPagination.limit;
    },

    getPublicQuestionsFailure: (state, action: PayloadAction<string>) => {
      state.publicQuestionsPagination.loading = false;
      state.getAllQuestionsError = action.payload;
    },

    loadMorePublicQuestionsRequest: (
      state,
      _action: PayloadAction<GetPublicUserContentPayload>,
    ) => {
      void _action;
      state.publicQuestionsPagination.loadMoreLoading = true;
    },

    loadMorePublicQuestionsSuccess: (
      state,
      action: PayloadAction<Questions[]>,
    ) => {
      state.publicQuestionsPagination.loadMoreLoading = false;

      state.publicQuestions = [...state.publicQuestions, ...action.payload];

      state.publicQuestionsPagination.page += 1;

      state.publicQuestionsPagination.hasMore =
        action.payload.length === state.publicQuestionsPagination.limit;
    },

    loadMorePublicQuestionsFailure: (state, action: PayloadAction<string>) => {
      state.publicQuestionsPagination.loadMoreLoading = false;
      state.getAllQuestionsError = action.payload;
    },

    changePasswordRequest: (
      state,
      _action: PayloadAction<ChangePasswordFormValues>,
    ) => {
      state.changePasswordLoading = true;
      state.changePasswordError = null;
    },
    changePasswordSuccess: (state) => {
      state.changePasswordLoading = false;
      state.changePasswordData = true;
    },
    changePasswordFailure: (state, action: PayloadAction<string>) => {
      state.changePasswordLoading = false;
      state.changePasswordError = action.payload;
    },
    resetChangePasswordStatus: (state) => {
      state.changePasswordData = false;
      state.changePasswordError = null;
    },
  },
});

export const {
  getProfileRequest,
  getProfileSuccess,
  getProfileFailure,
  getPublicProfileRequest,
  getPublicProfileSuccess,
  getPublicProfileFailure,
  updateProfileRequest,
  updateProfileSuccess,
  updateProfileFailure,
  avatarUploadRequest,
  avatarUploadSuccess,
  avatarUploadFailure,
  avatarUploadConfirmRequest,
  avatarUploadConfirmSuccess,
  avatarUploadConfirmFailure,
  getAllPrepmatesRequest,
  getAllPrepmatesSuccess,
  getAllPrepmatesFailure,
  loadMorePrepmatesRequest,
  loadMorePrepmatesSuccess,
  loadMorePrepmatesFailure,
  getAllPendingRequestsRequest,
  getAllPendingRequestsSuccess,
  getAllPendingRequestsFailure,
  loadMorePendingRequests,
  loadMorePendingRequestsSuccess,
  loadMorePendingRequestsFailure,
  acceptConnectionRequest,
  acceptConnectionSuccess,
  acceptConnectionFaliure,
  sendConnectionRequest,
  sendConnectionRequestSuccess,
  sendConnectionRequestFailure,
  removePendingRequest,
  declineConnectionRequest,
  declineConnectionSuccess,
  declineConnectionFaliure,
  removeDeclineRequest,
  getAllFriendsRequest,
  getAllFriendsSuccess,
  getAllFriendsFailure,
  markConversationReadRequest,
  conversationUpdatedRequest,
  getAllPostsRequest,
  allPostsSuccess,
  allPostsFailure,
  loadMorePostsRequest,
  loadMorePostsSuccess,
  loadMorePostsFailure,
  helpfulRequest,
  helpfulSuccess,
  helpfulFailure,
  clearHelpfulSuccess,
  removeHelpfulRequest,
  removeHelpfulFailure,
  saveRequest,
  saveFailure,
  removeSave,
  removeSaveFailure,
  getAllCommentsRequest,
  getAllCommentsSuccess,
  getAllCommentsFailure,
  loadMoreCommentsRequest,
  loadMoreCommentsSuccess,
  loadMoreCommentsFailure,
  createPostCommentRequest,
  createPostCommentSuccess,
  createPostCommentFailure,
  likeCommentRequest,
  likeCommentFailure,
  deleteLikeCommentRequest,
  deleteLikeCommentFailure,
  getAllQuestionsRequest,
  getAllQuestionsSuccess,
  getAllQuestionsFailure,
  loadMoreQuestionsRequest,
  loadMoreQuestionsSuccess,
  loadMoreQuestionsFailure,
  upvoteQuestionRequest,
  upvoteQuestionSuccess,
  upvoteQuestionFailure,
  dislikeQuestionRequest,
  dislikeQuestionSuccess,
  dislikeQuestionFailure,
  getSavedPostsRequest,
  getSavedPostsSuccess,
  getSavedPostsFailure,
  loadMoreSavedPostsRequest,
  loadMoreSavedPostsSuccess,
  loadMoreSavedPostsFailure,
  getSavedQuestionsRequest,
  getSavedQuestionsSuccess,
  getSavedQuestionsFailure,
  loadMoreSavedQuestionsRequest,
  loadMoreSavedQuestionsSuccess,
  loadMoreSavedQuestionsFailure,
  getPublicPostsRequest,
  getPublicPostsSuccess,
  getPublicPostsFailure,
  loadMorePublicPostsRequest,
  loadMorePublicPostsSuccess,
  loadMorePublicPostsFailure,
  getPublicQuestionsRequest,
  getPublicQuestionsSuccess,
  getPublicQuestionsFailure,
  loadMorePublicQuestionsRequest,
  loadMorePublicQuestionsSuccess,
  loadMorePublicQuestionsFailure,
  changePasswordRequest,
  changePasswordFailure,
  changePasswordSuccess,
  resetChangePasswordStatus,
} = profileSlice.actions;
export default profileSlice.reducer;
