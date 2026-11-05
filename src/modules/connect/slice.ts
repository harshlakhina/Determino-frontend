import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  Challenge,
  ChatMessage,
  ConnectState,
  CreateGroupPayload,
  CreatePostCommentPayload,
  CreatePostPayload,
  CreateQuestionAnswerFailurePayload,
  CreateQuestionAnswerPayload,
  CreateQuestionPayload,
  GetActiveGroupMembers,
  GetChatMessagesRequestPayload,
  Group,
  GroupMember,
  GroupTab,
  HashtagSuggestion,
  JoinGroupFailurePayload,
  LoadMoreChatMessagesSuccessPayload,
  LoadMoreCommentsPayload,
  LoadMoreQuestionAnswersPayload,
  PaginationPayload,
  Post,
  PostComment,
  PostPollVoteFailure,
  PostPollVotePayload,
  QuestionAnswer,
  Questions,
  QuizData,
  QuizResult,
  ReplaceOptimisticMessagePayload,
  SubmitDailyGkQuizPayload,
  SubmitDailyGkQuizResponse,
  TodayLeaderboard,
  TrendingGroups,
  TrendingTopics,
  UpdateChatMessageStatusPayload,
  UpdateGroupPayload,
  UploadAttachmentError,
  UploadAttachmentResponse,
  UploadAttachmentUrlPayload,
} from "./types";

const initialState: ConnectState = {
  loading: false,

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

  createPostLoading: false,
  createPostData: null,
  createPostError: null,

  uploadAttachmentLoading: {},
  uploadAttachmentData: [],
  uploadAttachmentError: null,
  uploadAttachmentFailedTempIds: [],

  hashtagSuggestionLoading: false,
  hashtagSuggestions: [],
  hashtagSuggestionError: null,

  // Comments
  getCommentsLoading: false,
  comments: [],
  getCommentsError: null,
  pageComments: 1,
  commentsLimit: 10,
  hasMoreComments: true,
  loadMoreCommentsLoading: false,

  createCommentLoading: false,
  createCommentData: null,
  createCommentError: null,

  postPollVoteLoading: false,
  postPollVoteError: null,

  // Questions
  questions: [],
  questionsPagination: {
    page: 1,
    limit: 10,
    hasMore: true,
    loading: false,
    loadMoreLoading: false,
  },

  createQuestionLoading: false,
  createQuestionData: false,
  createQuestionError: null,

  getAllQuestionsLoading: false,
  getAllQuestionsData: [],
  getAllQuestionsError: null,

  getQuestionDetailData: null,
  getQuestionDetailLoading: false,
  getQuestionDetailError: null,

  questionAnswersPagination: {
    page: 1,
    limit: 10,
    hasMore: true,
    loading: false,
    loadMoreLoading: false,
  },

  questionVoteLoading: {},
  answerVoteLoading: {},

  createQuestionAnswerLoading: false,
  createQuestionAnswerData: null,
  createQuestionAnswerError: null,

  getQuestionAnswersLoading: false,
  getQuestionAnswersData: [],
  getQuestionAnswersError: null,

  previousQuestionAnswers: null,

  acceptAnswerLoading: false,

  //groups
  getGroupsData: [],
  groupsPagination: {
    page: 1,
    limit: 10,
    loading: false,
    loadMoreLoading: false,
    hasMore: true,
  },
  getGroupsLoading: false,
  getGroupsError: null,

  updateGroupLoading: false,
  updateGroupError: null,

  promoteGroupMemberLoading: {},
  promoteGroupMemberError: {},

  // Join Group
  joinGroupLoading: {},
  joinGroupError: {},

  getGroupMembersLoading: false,
  loadMoreGroupMembersLoading: false,
  getGroupMembersData: [],
  groupMembersPage: 1,
  hasMoreGroupMembers: true,
  getGroupMembersError: null,

  leaveGroupLoading: false,
  leaveGroupSuccess: false,
  leaveGroupError: null,

  createGroupLoading: false,
  createGroupData: null,
  createGroupError: null,

  groupChatDetailLoading: false,
  groupChatDetailData: undefined,
  groupChatDetailError: null,

  getActiveGroupMembersData: null,
  getActiveGroupMembersLoading: false,
  getActiveGroupMembersError: null,

  getAllChatMessagesLoading: false,
  getAllChatMessagesData: [],
  getAllChatMessagesError: null,

  hasMoreChatMessages: true,
  getMoreChatMessagesLoading: false,

  // Challenges
  getChallengesLoading: false,
  getChallengesData: [],
  getChallengesError: null,

  joinChallengeLoading: {},
  joinChallengeError: {},

  // Today Leaderboard
  getTodayLeaderboardLoading: false,
  getTodayLeaderboardData: null,
  getTodayLeaderboardError: null,

  getQuizQuestionsLoading: false,
  getQuizQuestionsData: null,
  getQuizQuestionsError: null,

  submitDailyGkQuizLoading: false,
  submitDailyGkQuizData: null,
  submitDailyGkQuizError: null,

  getQuizResultLoading: false,
  getQuizResultData: null,
  getQuizResultError: null,

  getTrendingTopicsLoading: false,
  getTrendingTopics: [],
  getTrendingTopicsError: null,

  getTrendingGroupsLoading: false,
  getTrendingGroups: [],
  getTrendingGroupsError: null,

  joinTrendingGroupLoading: {},
  joinedTrendingGroupIds: [],
};

const connectSlice = createSlice({
  name: "connect",

  initialState,

  reducers: {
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

      if (!post) return;

      post.isHelpful = true;
      post.helpfulCount += 1;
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

      if (!post) return;

      post.isHelpful = false;
      post.helpfulCount -= 1;
    },

    clearHelpfulSuccess: (state, action: PayloadAction<string>) => {
      state.helpfulSuccess[action.payload] = false;
    },

    removeHelpfulRequest: (state, action: PayloadAction<string>) => {
      const post = state.posts.find((post) => post.id === action.payload);

      if (!post) return;

      post.isHelpful = false;
      post.helpfulCount -= 1;
    },

    removeHelpfulFailure: (state, action: PayloadAction<string>) => {
      const post = state.posts.find((post) => post.id === action.payload);

      if (!post) return;

      post.isHelpful = true;
      post.helpfulCount += 1;
    },

    createPostRequest: (state, action: PayloadAction<CreatePostPayload>) => {
      state.createPostLoading = true;
      state.createPostError = null;

      const tempPost: Post = {
        id: `temp-${Date.now()}`,
        title: action.payload.title,
        content: action.payload.content,
        type: action.payload.type,
        createdAt: new Date().toISOString(),

        isPending: true,

        author: {
          id: "temp-user",
          name: "You",
          exam: "",
          avatar: "",
        },

        helpfulCount: 0,
        isHelpful: false,
        attachments: [],
        isSaved: false,
        replyCount: 0,
        hashtags: [],
      };

      state.posts.unshift(tempPost);
    },
    createPostSuccess: (state, action: PayloadAction<Post>) => {
      state.createPostLoading = false;
      state.createPostData = action.payload;

      const tempPostIndex = state.posts.findIndex((post) => post.isPending);

      if (tempPostIndex !== -1) {
        state.posts[tempPostIndex] = action.payload;
      }
    },
    createPostFailure: (state, action: PayloadAction<string>) => {
      state.createPostLoading = false;
      state.createPostError = action.payload;

      state.posts = state.posts.filter((post) => post.isPending === false);
    },

    uploadAttachmentRequest: (
      state,
      action: PayloadAction<UploadAttachmentUrlPayload>,
    ) => {
      state.uploadAttachmentLoading[action.payload.tempId] = true;
      state.uploadAttachmentError = null;
    },

    uploadAttachmentSuccess: (
      state,
      action: PayloadAction<UploadAttachmentResponse>,
    ) => {
      const { tempId } = action.payload;
      state.uploadAttachmentLoading[tempId] = false;

      state.uploadAttachmentData.push(action.payload);
    },

    uploadAttachmentFailure: (
      state,
      action: PayloadAction<UploadAttachmentError>,
    ) => {
      const { tempId, error } = action.payload;

      state.uploadAttachmentLoading[action.payload.tempId] = false;
      state.uploadAttachmentError = error;
      state.uploadAttachmentFailedTempIds.push(tempId);
    },

    clearUploadAttachmentFailures: (state) => {
      state.uploadAttachmentFailedTempIds = [];
    },

    removeUploadedAttachment: (state, action: PayloadAction<number>) => {
      state.uploadAttachmentData = state.uploadAttachmentData.filter(
        (_, index) => index !== action.payload,
      );
    },
    clearUploadedAttachments: (state) => {
      state.uploadAttachmentData = [];
      state.uploadAttachmentError = null;
      state.uploadAttachmentLoading = {};
    },

    saveRequest: (state, action: PayloadAction<string>) => {
      const post = state.posts.find((post) => post.id === action.payload);

      if (!post) return;

      post.isSaved = true;
    },

    saveFailure: (state, action: PayloadAction<string>) => {
      const post = state.posts.find((post) => post.id === action.payload);

      if (!post) return;

      post.isSaved = false;
    },
    removeSave: (state, action: PayloadAction<string>) => {
      const post = state.posts.find((post) => post.id === action.payload);

      if (!post) return;

      post.isSaved = false;
    },
    removeSaveFailure: (state, action: PayloadAction<string>) => {
      const post = state.posts.find((post) => post.id === action.payload);

      if (!post) return;

      post.isSaved = true;
    },

    hashtagSuggestionRequest: (state, _action: PayloadAction<string>) => {
      state.hashtagSuggestionLoading = true;
      state.hashtagSuggestionError = null;
    },

    hashtagSuggestionSuccess: (
      state,
      action: PayloadAction<HashtagSuggestion[]>,
    ) => {
      state.hashtagSuggestionLoading = false;
      state.hashtagSuggestions = action.payload;
    },

    hashtagSuggestionFailure: (state, action: PayloadAction<string>) => {
      state.hashtagSuggestionLoading = false;
      state.hashtagSuggestionError = action.payload;
      state.hashtagSuggestions = [];
    },

    clearHashtagSuggestions: (state) => {
      state.hashtagSuggestions = [];
      state.hashtagSuggestionError = null;
      state.hashtagSuggestionLoading = false;
    },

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
      if (!post) return;

      post.replyCount += 1;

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
      if (!post) return;

      post.replyCount = Math.max(0, post.replyCount - 1);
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

    postPollVoteRequest: (
      state,
      action: PayloadAction<PostPollVotePayload>,
    ) => {
      const { postId, optionId } = action.payload;

      const post = state.posts.find((post) => post.id === postId);

      if (!post?.poll) return;

      post.poll.options.forEach((option) => {
        option.isSelected = option.id === optionId;
      });

      const selectedOption = post.poll.options.find(
        (option) => option.id === optionId,
      );

      if (selectedOption) {
        selectedOption.voteCount += 1;
      }

      state.postPollVoteLoading = true;
      state.postPollVoteError = null;
    },
    postPollVoteSuccess: (state) => {
      state.postPollVoteLoading = false;
      state.postPollVoteError = null;
    },
    postPollVoteFailure: (
      state,
      action: PayloadAction<PostPollVoteFailure>,
    ) => {
      const { postId, optionId, error } = action.payload;

      const post = state.posts.find((post) => post.id === postId);

      if (!post?.poll) return;

      const selectedOption = post.poll.options.find(
        (option) => option.id === optionId,
      );

      if (selectedOption && selectedOption.voteCount > 0) {
        selectedOption.voteCount -= 1;
      }

      if (selectedOption) {
        selectedOption.isSelected = false;
      }

      state.postPollVoteLoading = false;
      state.postPollVoteError = error;
    },

    //Questions
    createQuestionRequest: (
      state,
      action: PayloadAction<CreateQuestionPayload>,
    ) => {
      state.createQuestionLoading = true;
      state.createQuestionError = null;
      state.createQuestionData = false;

      const tempQuestion: Questions = {
        id: `temp-${Date.now()}`,
        title: action.payload.title,
        content: action.payload.content,
        type: "QUESTION",
        createdAt: new Date().toISOString(),

        author: {
          id: "temp-user",
          name: "You",
          exam: "",
          avatar: "",
        },

        upvoteCount: 0,
        isUpvoted: false,
        isSaved: false,
        answerCount: 0,
        hasAcceptedAnswer: false,

        isPending: true,

        hashtags: (action.payload.hashtags ?? []).map((name, index) => ({
          id: `temp-hashtag-${Date.now()}-${index}`,
          name,
        })),
      };

      state.getAllQuestionsData.unshift(tempQuestion);
    },

    createQuestionSuccess: (state, action: PayloadAction<Questions>) => {
      state.createQuestionLoading = false;
      state.createQuestionError = null;
      state.createQuestionData = true;

      const tempQuestionIndex = state.getAllQuestionsData.findIndex(
        (question) => question.isPending,
      );

      if (tempQuestionIndex !== -1) {
        state.getAllQuestionsData[tempQuestionIndex] = action.payload;
      } else {
        state.getAllQuestionsData.unshift(action.payload);
      }
    },

    createQuestionFailure: (state, action: PayloadAction<string>) => {
      state.createQuestionLoading = false;
      state.createQuestionError = action.payload;
      state.createQuestionData = false;

      state.getAllQuestionsData = state.getAllQuestionsData.filter(
        (question) => question.isPending === false,
      );
    },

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

    getQuestionDetailRequest: (state, _action: PayloadAction<string>) => {
      state.getQuestionDetailLoading = true;
      state.getQuestionDetailError = null;
    },

    getQuestionDetailSuccess: (state, action: PayloadAction<Questions>) => {
      state.getQuestionDetailLoading = false;
      state.getQuestionDetailData = action.payload;
      state.getQuestionDetailError = null;
    },

    getQuestionDetailFailure: (state, action: PayloadAction<string>) => {
      state.getQuestionDetailLoading = false;
      state.getQuestionDetailError = action.payload;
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

      if (!question) return;

      question.isUpvoted = true;
      question.upvoteCount += 1;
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

      if (!question) return;

      question.isUpvoted = false;
      question.upvoteCount = Math.max(0, question.upvoteCount - 1);
    },

    dislikeQuestionRequest: (state, action: PayloadAction<string>) => {
      const questionId = action.payload;

      state.questionVoteLoading[questionId] = true;

      const question = state.getAllQuestionsData.find(
        (question) => question.id === questionId,
      );

      if (!question) return;

      question.isUpvoted = false;
      question.upvoteCount = Math.max(0, question.upvoteCount - 1);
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

      if (!question) return;

      question.isUpvoted = true;
      question.upvoteCount += 1;
    },
    answerVoteRequest: (state, action: PayloadAction<string>) => {
      const answerId = action.payload;
      state.answerVoteLoading[answerId] = true;

      const answer = state.getQuestionAnswersData.find(
        (answer) => answer.id === answerId,
      );

      if (!answer) return;

      // Optimistic UI
      answer.isVoted = true;
      answer.voteCount += 1;
    },

    answerVoteSuccess: (state, action: PayloadAction<string>) => {
      const answerId = action.payload;
      state.answerVoteLoading[answerId] = false;
    },

    answerVoteFailure: (state, action: PayloadAction<string>) => {
      const answerId = action.payload;
      state.answerVoteLoading[answerId] = false;

      const answer = state.getQuestionAnswersData.find(
        (answer) => answer.id === answerId,
      );
      if (!answer) return;

      answer.isVoted = false;
      answer.voteCount = Math.max(0, answer.voteCount - 1);
    },

    deleteAnswerVoteRequest: (state, action: PayloadAction<string>) => {
      const answerId = action.payload;
      state.answerVoteLoading[answerId] = true;

      const answer = state.getQuestionAnswersData.find(
        (answer) => answer.id === answerId,
      );

      if (!answer) return;

      // Optimistic UI
      answer.isVoted = false;
      answer.voteCount = Math.max(0, answer.voteCount - 1);
    },

    deleteAnswerVoteSuccess: (state, action: PayloadAction<string>) => {
      const answerId = action.payload;
      state.answerVoteLoading[answerId] = false;
    },

    deleteAnswerVoteFailure: (state, action: PayloadAction<string>) => {
      const answerId = action.payload;
      state.answerVoteLoading[answerId] = false;

      const answer = state.getQuestionAnswersData.find(
        (answer) => answer.id === answerId,
      );

      if (!answer) return;

      answer.isVoted = true;
      answer.voteCount += 1;
    },

    createQuestionAnswerRequest: (
      state,
      action: PayloadAction<CreateQuestionAnswerPayload>,
    ) => {
      state.createQuestionAnswerLoading = true;
      state.createQuestionAnswerError = null;

      const tempAnswer: QuestionAnswer = {
        id: `temp-${Date.now()}`,
        content: action.payload.content,
        createdAt: new Date().toISOString(),
        author: {
          id: "temp-user",
          name: "You",
        },
        isAccepted: false,
        voteCount: 0,
        isVoted: false,
        isPending: true,
      };

      // Add pending answer immediately
      state.getQuestionAnswersData.unshift(tempAnswer);

      // Update question detail count
      if (state.getQuestionDetailData?.id === action.payload.questionId) {
        state.getQuestionDetailData.answerCount += 1;
      }

      // Update question list count if the question exists
      const question = state.getAllQuestionsData.find(
        (item) => item.id === action.payload.questionId,
      );

      if (question) {
        question.answerCount += 1;
      }
    },

    createQuestionAnswerSuccess: (
      state,
      action: PayloadAction<QuestionAnswer>,
    ) => {
      state.createQuestionAnswerLoading = false;
      state.createQuestionAnswerData = action.payload;

      const tempAnswerIdx = state.getQuestionAnswersData.findIndex(
        (answer) => answer.isPending,
      );

      if (tempAnswerIdx !== -1) {
        state.getQuestionAnswersData[tempAnswerIdx] = action.payload;
      }
    },

    createQuestionAnswerFailure: (
      state,
      action: PayloadAction<CreateQuestionAnswerFailurePayload>,
    ) => {
      state.createQuestionAnswerLoading = false;
      state.createQuestionAnswerError = action.payload.error;

      state.getQuestionAnswersData = state.getQuestionAnswersData.filter(
        (answer) => !answer.isPending,
      );

      // Roll back detail count safely
      if (state.getQuestionDetailData?.id === action.payload.questionId) {
        state.getQuestionDetailData.answerCount = Math.max(
          0,
          state.getQuestionDetailData.answerCount - 1,
        );
      }

      // Roll back list count
      const question = state.getAllQuestionsData.find(
        (item) => item.id === action.payload.questionId,
      );

      if (question) {
        question.answerCount = Math.max(0, question.answerCount - 1);
      }
    },
    getQuestionAnswersRequest: (state, _action: PayloadAction<string>) => {
      state.getQuestionAnswersLoading = true;
      state.getQuestionAnswersError = null;
      state.questionAnswersPagination.loading = true;
    },

    getQuestionAnswersSuccess: (
      state,
      action: PayloadAction<QuestionAnswer[]>,
    ) => {
      state.getQuestionAnswersLoading = false;
      state.questionAnswersPagination.loading = false;

      state.getQuestionAnswersData = action.payload;

      state.questionAnswersPagination.page = 1;

      state.questionAnswersPagination.hasMore =
        action.payload.length === state.questionAnswersPagination.limit;
    },

    getQuestionAnswersFailure: (state, action: PayloadAction<string>) => {
      state.getQuestionAnswersLoading = false;
      state.questionAnswersPagination.loading = false;
      state.getQuestionAnswersError = action.payload;
    },

    loadMoreQuestionAnswersRequest: (
      state,
      _action: PayloadAction<LoadMoreQuestionAnswersPayload>,
    ) => {
      state.questionAnswersPagination.loadMoreLoading = true;
    },

    loadMoreQuestionAnswersSuccess: (
      state,
      action: PayloadAction<QuestionAnswer[]>,
    ) => {
      state.questionAnswersPagination.loadMoreLoading = false;

      state.getQuestionAnswersData = [
        ...state.getQuestionAnswersData,
        ...action.payload,
      ];

      state.questionAnswersPagination.page += 1;

      state.questionAnswersPagination.hasMore =
        action.payload.length === state.questionAnswersPagination.limit;
    },

    loadMoreQuestionAnswersFailure: (state, action: PayloadAction<string>) => {
      state.questionAnswersPagination.loadMoreLoading = false;
      state.getQuestionAnswersError = action.payload;
    },

    optimisticAcceptAnswer: (state, action: PayloadAction<string>) => {
      state.previousQuestionAnswers = state.getQuestionAnswersData;

      state.getQuestionAnswersData = state.getQuestionAnswersData.map(
        (answer) => ({
          ...answer,
          isAccepted: answer.id === action.payload,
        }),
      );
    },

    acceptAnswerRequest: (state, _action: PayloadAction<string>) => {
      state.acceptAnswerLoading = true;
    },
    acceptAnswerSuccess: (state) => {
      state.acceptAnswerLoading = false;
      state.previousQuestionAnswers = null;
    },
    acceptAnswerFailure: (state) => {
      if (state.previousQuestionAnswers) {
        state.getQuestionAnswersData = state.previousQuestionAnswers;
        state.previousQuestionAnswers = null;
      }
      state.acceptAnswerLoading = false;
    },

    getAllGroupsRequest: (
      state,
      _action: PayloadAction<{ groupsActiveTab: GroupTab; search?: string }>,
    ) => {
      state.groupsPagination.loading = true;
      state.getGroupsError = null;
    },
    getAllGroupsSuccess: (
      state,
      action: PayloadAction<{
        group: Group[];
        page: number;
        hasMore: boolean;
      }>,
    ) => {
      state.getGroupsData = action.payload.group;
      state.groupsPagination.loading = false;
      state.groupsPagination.page = action.payload.page;
      state.groupsPagination.hasMore = action.payload.hasMore;
    },
    getAllGroupsFailure: (state, action: PayloadAction<string>) => {
      state.groupsPagination.loading = false;
      state.getGroupsError = action.payload;
    },

    loadMoreGroupsRequest: (
      state,
      _action: PayloadAction<{
        page: number;
        limit: number;
        groupsActiveTab: GroupTab;
      }>,
    ) => {
      state.groupsPagination.loadMoreLoading = true;
      state.getGroupsError = null;
    },
    loadMoreGroupsSuccess: (
      state,
      action: PayloadAction<{
        group: Group[];
        page: number;
        hasMore: boolean;
      }>,
    ) => {
      state.groupsPagination.loadMoreLoading = false;
      state.getGroupsData = [...state.getGroupsData, ...action.payload.group];
      state.groupsPagination.page = action.payload.page;
      state.groupsPagination.hasMore = action.payload.hasMore;
    },
    loadMoreGroupsFailure: (state, action: PayloadAction<string>) => {
      state.groupsPagination.loadMoreLoading = false;
      state.getGroupsError = action.payload;
    },

    updateGroupRequest: (state, _action: PayloadAction<UpdateGroupPayload>) => {
      state.updateGroupLoading = true;
      state.updateGroupError = null;
    },

    updateGroupSuccess: (state) => {
      state.updateGroupLoading = false;
      state.updateGroupError = null;
    },

    updateGroupFailure: (state, action: PayloadAction<string>) => {
      state.updateGroupLoading = false;
      state.updateGroupError = action.payload;
    },

    promoteGroupMemberRequest: (
      state,
      action: PayloadAction<{
        groupId: string;
        targetUserId: string;
      }>,
    ) => {
      const { targetUserId } = action.payload;
      state.promoteGroupMemberLoading[targetUserId] = true;
      state.promoteGroupMemberError[targetUserId] = null;

      const member = state.getGroupMembersData.find(
        (member) => member.id === targetUserId,
      );

      if (member) member.role = "ADMIN";
    },

    promoteGroupMemberSuccess: (state, action: PayloadAction<string>) => {
      const targetUserId = action.payload;
      state.promoteGroupMemberLoading[targetUserId] = false;
      state.promoteGroupMemberError[targetUserId] = null;
    },

    promoteGroupMemberFailure: (
      state,
      action: PayloadAction<{
        targetUserId: string;
        error: string;
      }>,
    ) => {
      const { targetUserId, error } = action.payload;
      state.promoteGroupMemberLoading[targetUserId] = false;
      state.promoteGroupMemberError[targetUserId] = error;

      const member = state.getGroupMembersData.find(
        (member) => member.id === targetUserId,
      );

      if (member) member.role = "MEMBER";
    },

    createGroupRequest: (state, action: PayloadAction<CreateGroupPayload>) => {
      state.createGroupLoading = true;
      state.createGroupError = null;

      const tempGroup: Group = {
        id: `temp-${Date.now()}`,
        name: action.payload.name,
        description: action.payload.description || "",
        createdAt: new Date().toISOString(),
        memberCount: 1,
        isJoined: true,
        myRole: "ADMIN",
        conversationId: "",
        isPending: true,
        color: action.payload.color,
      };

      // Add pending group immediately
      state.getGroupsData.unshift(tempGroup);
    },

    createGroupSuccess: (state, action: PayloadAction<Group>) => {
      state.createGroupLoading = false;
      state.createGroupData = action.payload;

      const tempGroupIdx = state.getGroupsData.findIndex(
        (group) => group.isPending,
      );

      if (tempGroupIdx !== -1) {
        state.getGroupsData[tempGroupIdx] = action.payload;
      }
    },

    createGroupFailure: (state, action: PayloadAction<string>) => {
      state.createGroupLoading = false;
      state.createGroupError = action.payload;

      // Remove pending group
      state.getGroupsData = state.getGroupsData.filter(
        (group) => !group.isPending,
      );
    },

    joinGroupRequest: (state, action: PayloadAction<string>) => {
      const groupId = action.payload;

      state.joinGroupLoading[groupId] = true;
      state.joinGroupError[groupId] = null;

      const group = state.getGroupsData.find((group) => group.id === groupId);

      if (!group) return;

      group.isJoined = true;
      group.myRole = "MEMBER";
      group.memberCount += 1;
    },

    joinGroupSuccess: (state, action: PayloadAction<string>) => {
      const groupId = action.payload;

      state.joinGroupLoading[groupId] = false;
      state.joinGroupError[groupId] = null;
    },

    joinGroupFailure: (
      state,
      action: PayloadAction<JoinGroupFailurePayload>,
    ) => {
      const { groupId, error } = action.payload;

      state.joinGroupLoading[groupId] = false;
      state.joinGroupError[groupId] = error;

      const group = state.getGroupsData.find((g) => g.id === groupId);

      if (!group) return;

      group.isJoined = false;
      group.myRole = "ADMIN";
      group.memberCount -= 1;
    },

    getGroupMembersRequest: (
      state,
      _action: PayloadAction<{
        groupId: string;
        page: number;
        limit: number;
      }>,
    ) => {
      state.getGroupMembersLoading = true;
      state.getGroupMembersError = null;
    },
    getGroupMembersSuccess: (
      state,
      action: PayloadAction<{
        members: GroupMember[];
        page: number;
        hasMore: boolean;
      }>,
    ) => {
      state.getGroupMembersLoading = false;

      state.getGroupMembersData = action.payload.members;

      state.groupMembersPage = action.payload.page;

      state.hasMoreGroupMembers = action.payload.hasMore;
    },
    getGroupMembersFailure: (state, action: PayloadAction<string>) => {
      state.getGroupMembersLoading = false;
      state.getGroupMembersError = action.payload;
    },

    loadMoreGroupMembersRequest: (
      state,
      _action: PayloadAction<{
        groupId: string;
        page: number;
        limit: number;
      }>,
    ) => {
      state.loadMoreGroupMembersLoading = true;
      state.getGroupMembersError = null;
    },
    loadMoreGroupMembersSuccess: (
      state,
      action: PayloadAction<{
        members: GroupMember[];
        page: number;
        hasMore: boolean;
      }>,
    ) => {
      state.loadMoreGroupMembersLoading = false;

      state.getGroupMembersData = [
        ...state.getGroupMembersData,
        ...action.payload.members,
      ];

      state.groupMembersPage = action.payload.page;

      state.hasMoreGroupMembers = action.payload.hasMore;
    },
    loadMoreGroupMembersFailure: (state, action: PayloadAction<string>) => {
      state.loadMoreGroupMembersLoading = false;
      state.getGroupMembersError = action.payload;
    },

    clearGroupMembersState: (state) => {
      state.getGroupMembersLoading = false;
      state.loadMoreGroupMembersLoading = false;
      state.getGroupMembersData = [];
      state.getGroupMembersError = null;
    },

    leaveGroupRequest: (state, _action: PayloadAction<string>) => {
      state.leaveGroupLoading = true;
      state.leaveGroupError = null;
      state.leaveGroupSuccess = false;
    },

    leaveGroupSuccess: (state) => {
      state.leaveGroupLoading = false;
      state.leaveGroupError = null;
      state.leaveGroupSuccess = true;
    },

    leaveGroupFailure: (state, action: PayloadAction<string>) => {
      state.leaveGroupLoading = false;
      state.leaveGroupError = action.payload;
      state.leaveGroupSuccess = false;
    },

    clearLeaveGroupState: (state) => {
      state.leaveGroupLoading = false;
      state.leaveGroupSuccess = false;
      state.leaveGroupError = null;
    },

    groupChatDetailRequest: (state, _action: PayloadAction<string>) => {
      state.groupChatDetailLoading = true;
      state.groupChatDetailError = null;
    },

    groupChatDetailSuccess: (state, action: PayloadAction<Group>) => {
      state.groupChatDetailLoading = false;
      state.groupChatDetailData = action.payload;
      state.groupChatDetailError = null;
    },
    groupChatDetailFailure: (state, action: PayloadAction<string>) => {
      state.groupChatDetailLoading = false;
      state.groupChatDetailError = action.payload;
    },

    getActiveGroupMembersRequest: (state, _action: PayloadAction<string>) => {
      state.getActiveGroupMembersLoading = true;
      state.getActiveGroupMembersError = null;
    },
    getActiveGroupMembersSuccess: (
      state,
      action: PayloadAction<GetActiveGroupMembers[]>,
    ) => {
      state.getActiveGroupMembersLoading = false;
      state.getActiveGroupMembersData = action.payload;
    },
    getActiveGroupMembersFailure: (state, action: PayloadAction<string>) => {
      state.getActiveGroupMembersLoading = false;
      state.getActiveGroupMembersError = action.payload;
    },

    clearActiveGroupMembersState: (state) => {
      state.getActiveGroupMembersData = null;
      state.getActiveGroupMembersLoading = false;
    },

    addActiveGroupMember: (
      state,
      action: PayloadAction<GetActiveGroupMembers>,
    ) => {
      state.getActiveGroupMembersData?.unshift(action.payload);
    },

    removeActiveGroupMember: (state, action: PayloadAction<string>) => {
      if (!state.getActiveGroupMembersData) return;

      state.getActiveGroupMembersData = state.getActiveGroupMembersData.filter(
        (member) => member.id != action.payload,
      );
    },

    getAllChatMessagesRequest: (
      state,
      _action: PayloadAction<GetChatMessagesRequestPayload>,
    ) => {
      state.getAllChatMessagesLoading = true;
      state.getAllChatMessagesError = null;
    },

    getAllChatMessagesSuccess: (
      state,
      action: PayloadAction<ChatMessage[]>,
    ) => {
      state.getAllChatMessagesLoading = false;
      state.getAllChatMessagesData = action.payload;
      state.getAllChatMessagesError = null;
    },

    getAllChatMessagesFailure: (state, action: PayloadAction<string>) => {
      state.getAllChatMessagesLoading = false;
      state.getAllChatMessagesError = action.payload;
    },

    loadMoreChatMessagesRequest: (
      state,
      _action: PayloadAction<GetChatMessagesRequestPayload>,
    ) => {
      state.getMoreChatMessagesLoading = true;
    },

    loadMoreChatMessagesSuccess: (
      state,
      action: PayloadAction<LoadMoreChatMessagesSuccessPayload>,
    ) => {
      state.getAllChatMessagesData = [
        ...action.payload.messages,
        ...state.getAllChatMessagesData,
      ];

      state.hasMoreChatMessages = action.payload.hasMore;
      state.getMoreChatMessagesLoading = false;
    },
    loadMoreChatMessagesFailure: (state) => {
      state.getMoreChatMessagesLoading = false;
    },
    addOptimisticChatMessage: (state, action: PayloadAction<ChatMessage>) => {
      state.getAllChatMessagesData.push(action.payload);
    },

    updateChatMessageStatus: (
      state,
      action: PayloadAction<UpdateChatMessageStatusPayload>,
    ) => {
      const message = state.getAllChatMessagesData.find(
        (item) => item.id === action.payload.messageId,
      );

      if (message) {
        message.status = action.payload.status;
      }
    },
    replaceOptimisticMessage: (
      state,
      action: PayloadAction<ReplaceOptimisticMessagePayload>,
    ) => {
      const message = state.getAllChatMessagesData.find(
        (item) => item.id === action.payload.temporaryMessageId,
      );

      if (!message) {
        return;
      }

      message.id = action.payload.realMessageId;
      message.status = "sent";
    },

    optimisticDeleteChatMessage: (state, action: PayloadAction<string>) => {
      const message = state.getAllChatMessagesData.find(
        (message) => message.id === action.payload,
      );

      if (!message) {
        return;
      }
      message.isDeleted = true;
      message.deleteStatus = "deleting";
    },

    rollbackDeleteChatMessage: (state, action: PayloadAction<string>) => {
      const message = state.getAllChatMessagesData.find(
        (message) => message.id === action.payload,
      );

      if (!message) {
        return;
      }

      message.deleteStatus = undefined;
    },
    markChatMessageDeleted: (state, action: PayloadAction<string>) => {
      const message = state.getAllChatMessagesData.find(
        (message) => message.id === action.payload,
      );

      if (!message) {
        return;
      }

      message.isDeleted = true;
      message.deleteStatus = "deleted";
    },

    getChallengesRequest: (state) => {
      state.getChallengesLoading = true;
      state.getChallengesError = null;
    },

    getChallengesSuccess: (state, action: PayloadAction<Challenge[]>) => {
      state.getChallengesLoading = false;
      state.getChallengesData = action.payload;
      state.getChallengesError = null;
    },

    getChallengesFailure: (state, action: PayloadAction<string>) => {
      state.getChallengesLoading = false;
      state.getChallengesError = action.payload;
    },

    joinChallengeRequest: (state, action: PayloadAction<string>) => {
      const challengeId = action.payload;

      state.joinChallengeLoading[challengeId] = true;
      state.joinChallengeError[challengeId] = null;

      const challenge = state.getChallengesData.find(
        (challenge) => challenge.id === challengeId,
      );

      if (challenge) {
        challenge.isJoined = true;
      }
    },

    joinChallengeSuccess: (state, action: PayloadAction<string>) => {
      const challengeId = action.payload;

      state.joinChallengeLoading[challengeId] = false;
      state.joinChallengeError[challengeId] = null;
    },

    joinChallengeFailure: (
      state,
      action: PayloadAction<{ id: string; error: string }>,
    ) => {
      const { id, error } = action.payload;

      state.joinChallengeLoading[id] = false;
      state.joinChallengeError[id] = error;

      const challenge = state.getChallengesData.find(
        (challenge) => challenge.id === id,
      );

      if (challenge) {
        challenge.isJoined = false; // rollback
      }
    },

    getTodayLeaderboardRequest: (state, _action: PayloadAction<string>) => {
      state.getTodayLeaderboardLoading = true;
      state.getTodayLeaderboardError = null;
    },

    getTodayLeaderboardSuccess: (
      state,
      action: PayloadAction<TodayLeaderboard>,
    ) => {
      state.getTodayLeaderboardLoading = false;
      state.getTodayLeaderboardData = action.payload;
    },
    getTodayLeaderboardFailure: (state, action: PayloadAction<string>) => {
      state.getTodayLeaderboardLoading = false;
      state.getTodayLeaderboardError = action.payload;
    },

    getQuizQuestionsRequest: (state, _action: PayloadAction<string>) => {
      state.getQuizQuestionsLoading = true;
      state.getQuizQuestionsError = null;
    },

    getQuizQuestionsSuccess: (state, action: PayloadAction<QuizData>) => {
      state.getQuizQuestionsLoading = false;
      state.getQuizQuestionsData = action.payload;
    },

    getQuizQuestionsFailure: (state, action: PayloadAction<string>) => {
      state.getQuizQuestionsLoading = false;
      state.getQuizQuestionsError = action.payload;
    },

    submitDailyGkQuizRequest: (
      state,
      _action: PayloadAction<SubmitDailyGkQuizPayload>,
    ) => {
      state.submitDailyGkQuizLoading = true;
      state.submitDailyGkQuizError = null;
    },

    submitDailyGkQuizSuccess: (
      state,
      action: PayloadAction<SubmitDailyGkQuizResponse>,
    ) => {
      state.submitDailyGkQuizLoading = false;
      state.submitDailyGkQuizData = action.payload;
    },
    submitDailyGkQuizFailure: (state, action: PayloadAction<string>) => {
      state.submitDailyGkQuizLoading = false;
      state.submitDailyGkQuizError = action.payload;
    },

    resetSubmitDailyGkQuiz: (state) => {
      state.submitDailyGkQuizLoading = false;
      state.submitDailyGkQuizData = null;
      state.submitDailyGkQuizError = null;
    },

    getQuizResultRequest: (state, _action: PayloadAction<string>) => {
      state.getQuizResultLoading = true;
      state.getQuizResultError = null;
    },

    getQuizResultSuccess: (state, action: PayloadAction<QuizResult>) => {
      state.getQuizResultLoading = false;
      state.getQuizResultData = action.payload;
    },

    getQuizResultFailure: (state, action: PayloadAction<string>) => {
      state.getQuizResultLoading = false;
      state.getQuizResultError = action.payload;
    },

    getTrendingTopicsRequest: (state) => {
      state.getTrendingTopicsLoading = true;
      state.getTrendingTopicsError = null;
    },
    getTrendingTopicsSuccess: (
      state,
      action: PayloadAction<TrendingTopics[]>,
    ) => {
      state.getTrendingTopicsLoading = false;
      state.getTrendingTopics = action.payload;
    },
    getTrendingTopicsFailure: (state, action: PayloadAction<string>) => {
      state.getTrendingTopicsLoading = false;
      state.getTrendingTopicsError = action.payload;
    },

    getTrendingGroupsRequest: (state) => {
      state.getTrendingGroupsLoading = true;
      state.getTrendingGroupsError = null;
    },
    getTrendingGroupsSuccess: (
      state,
      action: PayloadAction<TrendingGroups[]>,
    ) => {
      state.getTrendingGroupsLoading = false;
      state.getTrendingGroups = action.payload;
    },
    getTrendingGroupsFailure: (state, action: PayloadAction<string>) => {
      state.getTrendingGroupsLoading = false;
      state.getTrendingGroupsError = action.payload;
    },

    joinTrendingGroupRequest: (state, action: PayloadAction<string>) => {
      const groupId = action.payload;

      state.joinTrendingGroupLoading[groupId] = true;

      if (!state.joinedTrendingGroupIds.includes(groupId)) {
        state.joinedTrendingGroupIds.push(groupId);
      }
    },
    joinTrendingGroupSuccess: (state, action: PayloadAction<string>) => {
      const groupId = action.payload;

      state.joinTrendingGroupLoading[groupId] = false;

      state.getTrendingGroups = state.getTrendingGroups.filter(
        (group) => group.id !== groupId,
      );
    },

    joinTrendingGroupFailure: (state, action: PayloadAction<string>) => {
      const groupId = action.payload;

      state.joinTrendingGroupLoading[groupId] = false;

      state.joinedTrendingGroupIds = state.joinedTrendingGroupIds.filter(
        (id) => id !== groupId,
      );
    },
  },
});

export const {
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

  createPostRequest,
  createPostFailure,
  createPostSuccess,

  uploadAttachmentRequest,
  uploadAttachmentSuccess,
  uploadAttachmentFailure,
  clearUploadAttachmentFailures,
  removeUploadedAttachment,
  clearUploadedAttachments,

  saveRequest,
  saveFailure,

  removeSave,
  removeSaveFailure,

  hashtagSuggestionRequest,
  hashtagSuggestionSuccess,
  hashtagSuggestionFailure,
  clearHashtagSuggestions,

  getAllCommentsRequest,
  getAllCommentsSuccess,
  getAllCommentsFailure,

  loadMoreCommentsRequest,
  loadMoreCommentsSuccess,
  loadMoreCommentsFailure,

  createPostCommentRequest,
  createPostCommentFailure,
  createPostCommentSuccess,

  likeCommentRequest,
  likeCommentFailure,
  deleteLikeCommentRequest,
  deleteLikeCommentFailure,

  postPollVoteRequest,
  postPollVoteSuccess,
  postPollVoteFailure,

  //Questions
  createQuestionSuccess,
  createQuestionRequest,
  createQuestionFailure,

  getAllQuestionsRequest,
  getAllQuestionsSuccess,
  getAllQuestionsFailure,

  getQuestionDetailRequest,
  getQuestionDetailSuccess,
  getQuestionDetailFailure,

  loadMoreQuestionsRequest,
  loadMoreQuestionsSuccess,
  loadMoreQuestionsFailure,

  upvoteQuestionRequest,
  upvoteQuestionSuccess,
  upvoteQuestionFailure,

  dislikeQuestionRequest,
  dislikeQuestionSuccess,
  dislikeQuestionFailure,

  createQuestionAnswerRequest,
  createQuestionAnswerFailure,
  createQuestionAnswerSuccess,

  getQuestionAnswersRequest,
  getQuestionAnswersSuccess,
  getQuestionAnswersFailure,

  loadMoreQuestionAnswersRequest,
  loadMoreQuestionAnswersSuccess,
  loadMoreQuestionAnswersFailure,

  answerVoteRequest,
  answerVoteSuccess,
  answerVoteFailure,
  deleteAnswerVoteRequest,
  deleteAnswerVoteSuccess,
  deleteAnswerVoteFailure,

  optimisticAcceptAnswer,
  acceptAnswerRequest,
  acceptAnswerSuccess,
  acceptAnswerFailure,

  getAllGroupsRequest,
  getAllGroupsFailure,
  getAllGroupsSuccess,

  loadMoreGroupsRequest,
  loadMoreGroupsSuccess,
  loadMoreGroupsFailure,

  updateGroupRequest,
  updateGroupSuccess,
  updateGroupFailure,

  promoteGroupMemberRequest,
  promoteGroupMemberSuccess,
  promoteGroupMemberFailure,

  createGroupRequest,
  createGroupSuccess,
  createGroupFailure,

  joinGroupRequest,
  joinGroupSuccess,
  joinGroupFailure,

  getGroupMembersRequest,
  getGroupMembersSuccess,
  getGroupMembersFailure,

  loadMoreGroupMembersRequest,
  loadMoreGroupMembersSuccess,
  loadMoreGroupMembersFailure,
  clearGroupMembersState,

  leaveGroupRequest,
  leaveGroupSuccess,
  leaveGroupFailure,
  clearLeaveGroupState,

  groupChatDetailRequest,
  groupChatDetailSuccess,
  groupChatDetailFailure,

  getActiveGroupMembersRequest,
  getActiveGroupMembersSuccess,
  getActiveGroupMembersFailure,
  clearActiveGroupMembersState,
  addActiveGroupMember,
  removeActiveGroupMember,

  getAllChatMessagesRequest,
  getAllChatMessagesSuccess,
  getAllChatMessagesFailure,

  loadMoreChatMessagesRequest,
  loadMoreChatMessagesSuccess,
  loadMoreChatMessagesFailure,

  addOptimisticChatMessage,
  updateChatMessageStatus,
  replaceOptimisticMessage,

  optimisticDeleteChatMessage,
  rollbackDeleteChatMessage,
  markChatMessageDeleted,

  getChallengesRequest,
  getChallengesSuccess,
  getChallengesFailure,

  joinChallengeRequest,
  joinChallengeSuccess,
  joinChallengeFailure,

  getTodayLeaderboardRequest,
  getTodayLeaderboardSuccess,
  getTodayLeaderboardFailure,

  getQuizQuestionsRequest,
  getQuizQuestionsSuccess,
  getQuizQuestionsFailure,

  submitDailyGkQuizRequest,
  submitDailyGkQuizSuccess,
  submitDailyGkQuizFailure,
  resetSubmitDailyGkQuiz,

  getQuizResultRequest,
  getQuizResultSuccess,
  getQuizResultFailure,

  getTrendingTopicsRequest,
  getTrendingTopicsFailure,
  getTrendingTopicsSuccess,

  getTrendingGroupsRequest,
  getTrendingGroupsSuccess,
  getTrendingGroupsFailure,

  joinTrendingGroupRequest,
  joinTrendingGroupSuccess,
  joinTrendingGroupFailure,
} = connectSlice.actions;
export default connectSlice.reducer;
