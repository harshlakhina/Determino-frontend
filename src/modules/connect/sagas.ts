import { call, delay, put, takeEvery, takeLatest } from "redux-saga/effects";

import {
  getAllPostsRequest,
  allPostsSuccess,
  allPostsFailure,
  loadMorePostsRequest,
  loadMorePostsSuccess,
  loadMorePostsFailure,
  removeHelpfulRequest,
  helpfulRequest,
  removeHelpfulFailure,
  createPostRequest,
  createPostSuccess,
  createPostFailure,
  uploadAttachmentRequest,
  uploadAttachmentFailure,
  uploadAttachmentSuccess,
  helpfulFailure,
  saveRequest,
  saveFailure,
  removeSave,
  removeSaveFailure,
  hashtagSuggestionSuccess,
  hashtagSuggestionFailure,
  hashtagSuggestionRequest,
  getAllCommentsRequest,
  getAllCommentsFailure,
  getAllCommentsSuccess,
  createPostCommentRequest,
  createPostCommentSuccess,
  createPostCommentFailure,
  likeCommentRequest,
  likeCommentFailure,
  deleteLikeCommentRequest,
  deleteLikeCommentFailure,
  postPollVoteRequest,
  postPollVoteFailure,
  postPollVoteSuccess,
  helpfulSuccess,
  loadMoreCommentsSuccess,
  loadMoreCommentsRequest,
  loadMoreCommentsFailure,
  createQuestionRequest,
  createQuestionSuccess,
  createQuestionFailure,
  getAllQuestionsRequest,
  getAllQuestionsFailure,
  getAllQuestionsSuccess,
  upvoteQuestionRequest,
  upvoteQuestionFailure,
  upvoteQuestionSuccess,
  dislikeQuestionFailure,
  dislikeQuestionRequest,
  dislikeQuestionSuccess,
  createQuestionAnswerRequest,
  createQuestionAnswerSuccess,
  createQuestionAnswerFailure,
  getQuestionAnswersRequest,
  getQuestionAnswersSuccess,
  getQuestionAnswersFailure,
  answerVoteRequest,
  answerVoteSuccess,
  answerVoteFailure,
  deleteAnswerVoteRequest,
  deleteAnswerVoteSuccess,
  deleteAnswerVoteFailure,
  acceptAnswerRequest,
  acceptAnswerFailure,
  acceptAnswerSuccess,
  loadMoreQuestionsRequest,
  loadMoreQuestionsSuccess,
  loadMoreQuestionsFailure,
  createGroupRequest,
  createGroupSuccess,
  createGroupFailure,
  getAllGroupsRequest,
  getAllGroupsSuccess,
  getAllGroupsFailure,
  joinGroupRequest,
  joinGroupFailure,
  joinGroupSuccess,
  getAllChatMessagesRequest,
  getAllChatMessagesSuccess,
  getAllChatMessagesFailure,
  loadMoreChatMessagesRequest,
  loadMoreChatMessagesSuccess,
  loadMoreChatMessagesFailure,
  groupChatDetailRequest,
  groupChatDetailSuccess,
  groupChatDetailFailure,
  getQuestionDetailRequest,
  getQuestionDetailFailure,
  getQuestionDetailSuccess,
  loadMoreQuestionAnswersRequest,
  loadMoreQuestionAnswersSuccess,
  loadMoreQuestionAnswersFailure,
  leaveGroupRequest,
  leaveGroupSuccess,
  leaveGroupFailure,
  getChallengesRequest,
  getChallengesFailure,
  getChallengesSuccess,
  joinChallengeRequest,
  joinChallengeSuccess,
  joinChallengeFailure,
  getQuizQuestionsRequest,
  getQuizQuestionsSuccess,
  getQuizQuestionsFailure,
  submitDailyGkQuizRequest,
  submitDailyGkQuizFailure,
  submitDailyGkQuizSuccess,
  getTodayLeaderboardRequest,
  getTodayLeaderboardFailure,
  getTodayLeaderboardSuccess,
  getQuizResultRequest,
  getQuizResultSuccess,
  getQuizResultFailure,
  getGroupMembersRequest,
  getGroupMembersFailure,
  getGroupMembersSuccess,
  updateGroupRequest,
  updateGroupFailure,
  updateGroupSuccess,
  getActiveGroupMembersRequest,
  getActiveGroupMembersSuccess,
  getActiveGroupMembersFailure,
  promoteGroupMemberRequest,
  promoteGroupMemberFailure,
  promoteGroupMemberSuccess,
  loadMoreGroupMembersRequest,
  loadMoreGroupMembersSuccess,
  loadMoreGroupMembersFailure,
  loadMoreGroupsRequest,
  loadMoreGroupsSuccess,
  loadMoreGroupsFailure,
  getTrendingTopicsRequest,
  getTrendingTopicsSuccess,
  getTrendingTopicsFailure,
  getTrendingGroupsRequest,
  getTrendingGroupsFailure,
  getTrendingGroupsSuccess,
  joinTrendingGroupRequest,
  joinTrendingGroupSuccess,
  joinTrendingGroupFailure,
} from "./slice";

import api from "@/services/api";
import { CONNECT_ENDPOINTS } from "./endpoints";
import type { SagaIterator } from "redux-saga";
import { getApiErrorMessage } from "@/common/utils/apiError";
import { errorToast, successToast } from "@/common/utils/toast";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { CreatePostPayload, UploadAttachmentUrlPayload } from "./types";
import { STRINGS } from "@/common/constants/string";
import axios from "axios";

function* handleGetAllPosts(): SagaIterator {
  try {
    const response = yield call(api.get, CONNECT_ENDPOINTS.getAllPosts, {
      params: { page: 1, limit: 10 },
    });
    yield put(allPostsSuccess(response.data.data.posts));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.fetchPostsFailed,
    );
    yield put(allPostsFailure(errorMessage));
  }
}

function* handleLoadMorePosts(
  action: ReturnType<typeof loadMorePostsRequest>,
): SagaIterator {
  try {
    const response = yield call(api.get, CONNECT_ENDPOINTS.getAllPosts, {
      params: {
        page: action.payload.page,
        limit: action.payload.limit,
      },
    });
    yield put(loadMorePostsSuccess(response.data.data.posts));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.fetchPostsFailed,
    );
    yield put(loadMorePostsFailure(errorMessage));
    errorToast(errorMessage);
  }
}

function* handleHelpful(
  action: ReturnType<typeof helpfulRequest>,
): SagaIterator {
  try {
    yield call(api.post, CONNECT_ENDPOINTS.postHelpful(action.payload), {});

    yield put(helpfulSuccess(action.payload));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.helpfulFailed,
    );
    yield put(helpfulFailure(action.payload));
    errorToast(errorMessage);
  }
}

function* handleRemoveHelpful(
  action: ReturnType<typeof removeHelpfulRequest>,
): SagaIterator {
  try {
    yield call(api.delete, CONNECT_ENDPOINTS.deleteHelpful(action.payload));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.removeHelpfulFailed,
    );
    yield put(removeHelpfulFailure(action.payload));
    errorToast(errorMessage);
  }
}

function* handleSave(action: ReturnType<typeof saveRequest>): SagaIterator {
  try {
    yield call(api.post, CONNECT_ENDPOINTS.postSave(action.payload), {});
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.helpfulFailed,
    );
    yield put(saveFailure(action.payload));
    errorToast(errorMessage);
  }
}

function* handleRemoveSave(
  action: ReturnType<typeof saveRequest>,
): SagaIterator {
  try {
    yield call(api.delete, CONNECT_ENDPOINTS.postSave(action.payload));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.helpfulFailed,
    );
    yield put(removeSaveFailure(action.payload));
    errorToast(errorMessage);
  }
}

function* handleCreatePost(
  action: PayloadAction<CreatePostPayload>,
): SagaIterator {
  try {
    const response = yield call(
      api.post,
      CONNECT_ENDPOINTS.createPost,
      action.payload,
    );
    yield put(createPostSuccess(response.data.data));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.createPostFailed,
    );
    yield put(createPostFailure(errorMessage));
    errorToast(errorMessage);
  }
}

function* handleUploadAttachment(
  action: PayloadAction<UploadAttachmentUrlPayload>,
): SagaIterator {
  try {
    const response = yield call(
      api.post,
      CONNECT_ENDPOINTS.uploadAttachmentUrl,
      {
        fileName: action.payload.fileName,
        mimeType: action.payload.mimeType,
        fileSize: action.payload.fileSize,
        type: action.payload.type,
      },
    );

    const { uploadId, storagePath, uploadUrl } = response.data.data;

    yield call(api.put, uploadUrl, action.payload.file, {
      headers: {
        "Content-Type": action.payload.mimeType,
      },
    });

    yield put(
      uploadAttachmentSuccess({
        tempId: action.payload.tempId,
        uploadId,
        storagePath,
        uploadUrl,
        type: action.payload.type,
      }),
    );
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.uploadAttachmentFailed,
    );
    yield put(
      uploadAttachmentFailure({
        error: errorMessage,
        tempId: action.payload.tempId,
      }),
    );
    errorToast(errorMessage);
  }
}

function* handleHashtagSuggestion(
  action: ReturnType<typeof hashtagSuggestionRequest>,
): SagaIterator {
  try {
    const response = yield call(
      api.get,
      CONNECT_ENDPOINTS.getSuggestedHashtags,
      {
        params: {
          limit: 10,
          q: action.payload,
        },
      },
    );

    yield put(hashtagSuggestionSuccess(response.data.data.hashtags));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.fetchHashtagsFailed,
    );
    yield put(hashtagSuggestionFailure(errorMessage));
  }
}

function* handleGetAllComments(
  action: ReturnType<typeof getAllCommentsRequest>,
): SagaIterator {
  try {
    const response = yield call(
      api.get,
      CONNECT_ENDPOINTS.getAllComments(action.payload),
      {
        params: { page: 1, limit: 10 },
      },
    );
    yield put(getAllCommentsSuccess(response.data.data.comments));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.fetchCommentsFailed,
    );
    yield put(getAllCommentsFailure(errorMessage));
  }
}

function* handleLoadAllComments(
  action: ReturnType<typeof loadMoreCommentsRequest>,
): SagaIterator {
  try {
    const response = yield call(
      api.get,
      CONNECT_ENDPOINTS.getAllComments(action.payload.postId),
      {
        params: { page: action.payload.page, limit: action.payload.limit },
      },
    );
    yield put(loadMoreCommentsSuccess(response.data.data.comments));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.fetchCommentsFailed,
    );
    yield put(loadMoreCommentsFailure(errorMessage));
  }
}

function* handleCreatePoseComment(
  action: ReturnType<typeof createPostCommentRequest>,
): SagaIterator {
  try {
    const { id, comment } = action.payload;
    const response = yield call(api.post, CONNECT_ENDPOINTS.postComment(id), {
      content: comment,
    });

    yield put(createPostCommentSuccess(response.data.data));
  } catch {
    yield put(createPostCommentFailure(action.payload.id));
  }
}

function* handleLikeComment(
  action: ReturnType<typeof likeCommentRequest>,
): SagaIterator {
  try {
    yield call(api.post, CONNECT_ENDPOINTS.commentLike(action.payload), {});
  } catch (error: unknown) {
    yield put(likeCommentFailure(action.payload));
  }
}

function* handleDeleteLikeComment(
  action: ReturnType<typeof deleteLikeCommentRequest>,
): SagaIterator {
  try {
    yield call(api.delete, CONNECT_ENDPOINTS.deleteCommentLike(action.payload));
  } catch (error: unknown) {
    yield put(deleteLikeCommentFailure(action.payload));
  }
}

function* handlePostPollVote(
  action: ReturnType<typeof postPollVoteRequest>,
): SagaIterator {
  try {
    yield call(
      api.post,
      CONNECT_ENDPOINTS.postPollVote(action.payload.postId),
      {
        optionId: action.payload.optionId,
      },
    );

    yield put(postPollVoteSuccess());
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.pollVoteFailed,
    );
    yield put(
      postPollVoteFailure({
        postId: action.payload.postId,
        optionId: action.payload.optionId,
        error: errorMessage,
      }),
    );
  }
}

function* handleCreateQuestions(
  action: ReturnType<typeof createQuestionRequest>,
): SagaIterator {
  try {
    const response = yield call(
      api.post,
      CONNECT_ENDPOINTS.createQuestion,
      action.payload,
    );

    yield put(createQuestionSuccess(response.data.data));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.createQuestionFailed,
    );
    yield put(createQuestionFailure(errorMessage));
    errorToast(errorMessage);
  }
}

function* handleGetAllQuestions(): SagaIterator {
  try {
    const response = yield call(api.get, CONNECT_ENDPOINTS.getAllQuestions, {
      params: { page: 1, limit: 10 },
    });

    yield put(getAllQuestionsSuccess(response.data.data.questions));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.fetchQuestionsFailed,
    );
    yield put(getAllQuestionsFailure(errorMessage));
  }
}

function* handleQuestionDetailSaga(
  action: ReturnType<typeof getQuestionDetailRequest>,
): SagaIterator {
  try {
    const response = yield call(
      api.get,
      CONNECT_ENDPOINTS.getQuestionDetail(action.payload),
    );
    yield put(getQuestionDetailSuccess(response.data.data));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Failed");
    yield put(getQuestionDetailFailure(errorMessage));
  }
}

function* handleLoadMoreQuestions(
  action: ReturnType<typeof loadMoreQuestionsRequest>,
): SagaIterator {
  try {
    const response = yield call(api.get, CONNECT_ENDPOINTS.getAllQuestions, {
      params: {
        page: action.payload.page,
        limit: action.payload.limit,
      },
    });

    yield put(loadMoreQuestionsSuccess(response.data.data.questions));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.fetchQuestionsFailed,
    );

    yield put(loadMoreQuestionsFailure(errorMessage));
    errorToast(errorMessage);
  }
}

function* handleUpvoteQuestion(
  action: ReturnType<typeof upvoteQuestionRequest>,
): SagaIterator {
  try {
    yield call(api.post, CONNECT_ENDPOINTS.postHelpful(action.payload), {});

    yield put(upvoteQuestionSuccess(action.payload));
  } catch (error: unknown) {
    yield put(upvoteQuestionFailure(action.payload));
  }
}

function* handleDislikeQuestion(
  action: ReturnType<typeof dislikeQuestionRequest>,
): SagaIterator {
  try {
    yield call(api.delete, CONNECT_ENDPOINTS.deleteHelpful(action.payload));

    yield put(dislikeQuestionSuccess(action.payload));
  } catch (error: unknown) {
    yield put(dislikeQuestionFailure(action.payload));
  }
}

function* handleCreateQuestionsAnswer(
  action: ReturnType<typeof createQuestionAnswerRequest>,
): SagaIterator {
  try {
    const response = yield call(
      api.post,
      CONNECT_ENDPOINTS.createQuestionAnswer(action.payload.questionId),
      {
        content: action.payload.content,
      },
    );

    yield put(createQuestionAnswerSuccess(response.data.data));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Failed to create answer");

    yield put(
      createQuestionAnswerFailure({
        questionId: action.payload.questionId,
        error: errorMessage,
      }),
    );
  }
}

function* handleGetQuestionAnswers(
  action: ReturnType<typeof getQuestionAnswersRequest>,
): SagaIterator {
  try {
    const response = yield call(
      api.get,
      CONNECT_ENDPOINTS.getQuestionAnswers(action.payload),
      {
        params: {
          page: 1,
          limit: 10,
        },
      },
    );

    yield put(getQuestionAnswersSuccess(response.data.data.answers));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.fetchQuestionAnswersFailed,
    );

    yield put(getQuestionAnswersFailure(errorMessage));
    errorToast(errorMessage);
  }
}

function* handleLoadMoreQuestionAnswers(
  action: ReturnType<typeof loadMoreQuestionAnswersRequest>,
): SagaIterator {
  try {
    const { questionId, page, limit } = action.payload;

    const response = yield call(
      api.get,
      CONNECT_ENDPOINTS.getQuestionAnswers(questionId),
      {
        params: {
          page,
          limit,
        },
      },
    );

    yield put(loadMoreQuestionAnswersSuccess(response.data.data.answers));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.fetchQuestionAnswersFailed,
    );

    yield put(loadMoreQuestionAnswersFailure(errorMessage));
    errorToast(errorMessage);
  }
}

function* handleQuestionAnswerVote(
  action: ReturnType<typeof answerVoteRequest>,
): SagaIterator {
  const answerId = action.payload;
  try {
    yield call(api.post, CONNECT_ENDPOINTS.voteQuestionAnswer(answerId));
    yield put(answerVoteSuccess(answerId));
  } catch (error: unknown) {
    yield put(answerVoteFailure(answerId));
  }
}

function* handleDeleteQuestionAnswerVote(
  action: ReturnType<typeof deleteAnswerVoteRequest>,
): SagaIterator {
  const answerId = action.payload;
  try {
    yield call(
      api.delete,
      CONNECT_ENDPOINTS.deleteVoteQuestionAnswer(answerId),
    );
    yield put(deleteAnswerVoteSuccess(answerId));
  } catch (error: unknown) {
    yield put(deleteAnswerVoteFailure(answerId));
  }
}

function* handleAcceptAnswer(
  action: ReturnType<typeof acceptAnswerRequest>,
): SagaIterator {
  try {
    const answerId = action.payload;

    yield call(api.post, CONNECT_ENDPOINTS.acceptAnswer(answerId));
    yield put(acceptAnswerSuccess());
  } catch (error: unknown) {
    yield put(acceptAnswerFailure());
  }
}

function* handleCreateGroup(
  action: ReturnType<typeof createGroupRequest>,
): SagaIterator {
  try {
    const response = yield call(
      api.post,
      CONNECT_ENDPOINTS.createGroup,
      action.payload,
    );

    yield put(createGroupSuccess(response.data.data));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.createGroupFailed,
    );

    yield put(createGroupFailure(errorMessage));
  }
}

function* handleGetAllGroups(
  action: ReturnType<typeof getAllGroupsRequest>,
): SagaIterator {
  try {
    const response = yield call(api.get, CONNECT_ENDPOINTS.getAllGroups, {
      params: {
        page: 1,
        limit: 10,
        filter: action.payload.groupsActiveTab,
        search: action.payload.search,
      },
    });

    const { data, pagination } = response.data;
    yield put(
      getAllGroupsSuccess({
        group: data.groups,
        page: pagination.page,
        hasMore: pagination.page < pagination.totalPages,
      }),
    );
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.fetchGroupsFailed,
    );

    yield put(getAllGroupsFailure(errorMessage));
  }
}

function* handleloadMoreGroups(
  action: ReturnType<typeof loadMoreGroupsRequest>,
): SagaIterator {
  try {
    const response = yield call(api.get, CONNECT_ENDPOINTS.getAllGroups, {
      params: {
        page: action.payload.page,
        limit: action.payload.limit,
        filter: action.payload.groupsActiveTab,
      },
    });

    const { data, pagination } = response.data;
    yield put(
      loadMoreGroupsSuccess({
        group: data.groups,
        page: pagination.page,
        hasMore: pagination.page < pagination.totalPages,
      }),
    );
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.fetchGroupsFailed,
    );

    yield put(loadMoreGroupsFailure(errorMessage));
  }
}

function* handleUpdateGroup(
  action: ReturnType<typeof updateGroupRequest>,
): SagaIterator {
  try {
    yield call(
      api.patch,
      CONNECT_ENDPOINTS.updateGroup(action.payload.groupId),
      {
        name: action.payload.name,
        description: action.payload.description,
      },
    );

    yield put(updateGroupSuccess());
    successToast("Group details updated successfully.");
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");
    yield put(updateGroupFailure(errorMessage));
  }
}

function* handlePromoteGroupMember(
  action: ReturnType<typeof promoteGroupMemberRequest>,
): SagaIterator {
  try {
    yield call(
      api.post,
      CONNECT_ENDPOINTS.promoteGroupMember(
        action.payload.groupId,
        action.payload.targetUserId,
      ),
    );

    yield put(promoteGroupMemberSuccess(action.payload.targetUserId));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");
    yield put(
      promoteGroupMemberFailure({
        targetUserId: action.payload.targetUserId,
        error: errorMessage,
      }),
    );
  }
}

function* handleGetAllGroupMembers(
  action: ReturnType<typeof getGroupMembersRequest>,
): SagaIterator {
  try {
    const response = yield call(
      api.get,
      CONNECT_ENDPOINTS.getAllGroupMembers(action.payload.groupId),
      {
        params: {
          page: action.payload.page,
          limit: action.payload.limit,
        },
      },
    );

    const { members, pagination } = response.data.data;

    yield put(
      getGroupMembersSuccess({
        members,
        page: pagination.page,
        hasMore: pagination.page < pagination.totalPages,
      }),
    );
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");

    yield put(getGroupMembersFailure(errorMessage));
  }
}

function* handleLoadMoreGroupMembers(
  action: ReturnType<typeof loadMoreGroupMembersRequest>,
): SagaIterator {
  try {
    const response = yield call(
      api.get,
      CONNECT_ENDPOINTS.getAllGroupMembers(action.payload.groupId),
      {
        params: {
          page: action.payload.page,
          limit: action.payload.limit,
        },
      },
    );

    const { members, pagination } = response.data.data;

    yield put(
      loadMoreGroupMembersSuccess({
        members,
        page: pagination.page,
        hasMore: pagination.page < pagination.totalPages,
      }),
    );
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");

    yield put(loadMoreGroupMembersFailure(errorMessage));
  }
}

function* handleJoinGroup(
  action: ReturnType<typeof joinGroupRequest>,
): SagaIterator {
  try {
    yield call(api.post, CONNECT_ENDPOINTS.joinGroup(action.payload));

    yield put(joinGroupSuccess(action.payload));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.failedJoinGroup,
    );

    yield put(
      joinGroupFailure({ groupId: action.payload, error: errorMessage }),
    );
  }
}

function* handleLeaveGroup(
  action: ReturnType<typeof leaveGroupRequest>,
): SagaIterator {
  try {
    yield call(api.delete, CONNECT_ENDPOINTS.leaveGroup(action.payload));
    yield put(leaveGroupSuccess());
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Failed");
    yield put(leaveGroupFailure(errorMessage));

    if (axios.isAxiosError(error) && error.response?.data.statusCode == 409) {
      errorToast(errorMessage);
    }
  }
}

function* handleGetAllChatMessages(
  action: ReturnType<typeof getAllChatMessagesRequest>,
): SagaIterator {
  try {
    const { conversationId, limit } = action.payload;

    const response = yield call(
      api.get,
      CONNECT_ENDPOINTS.getAllChatMessages(conversationId),
      {
        params: {
          limit,
        },
      },
    );

    yield put(getAllChatMessagesSuccess(response.data.data.messages));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      "Failed to fetch chat messages",
    );
    yield put(getAllChatMessagesFailure(errorMessage));
  }
}

function* handleActiveGroupMembers(
  action: ReturnType<typeof getActiveGroupMembersRequest>,
): SagaIterator {
  try {
    const response = yield call(
      api.get,
      CONNECT_ENDPOINTS.getActiveGroupMembers(action.payload),
    );

    yield put(getActiveGroupMembersSuccess(response.data.data.onlineUsers));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");
    yield put(getActiveGroupMembersFailure(errorMessage));
  }
}

function* handleGroupChatDetail(
  action: ReturnType<typeof groupChatDetailRequest>,
): SagaIterator {
  try {
    const response = yield call(
      api.get,
      CONNECT_ENDPOINTS.getGroupChatDetail(action.payload),
    );
    yield put(groupChatDetailSuccess(response.data.data));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      "Failed to fetch group chat detail",
    );
    yield put(groupChatDetailFailure(errorMessage));
  }
}

function* handleLoadMoreChatMessages(
  action: ReturnType<typeof loadMoreChatMessagesRequest>,
): SagaIterator {
  try {
    const { conversationId, limit, before } = action.payload;

    const response = yield call(
      api.get,
      CONNECT_ENDPOINTS.getAllChatMessages(conversationId),
      {
        params: {
          limit,
          before,
        },
      },
    );

    yield put(
      loadMoreChatMessagesSuccess({
        messages: response.data.data.messages,
        hasMore: response.data.data.hasMore,
      }),
    );
  } catch (error) {
    console.error("LOAD MORE CHAT MESSAGES ERROR:", error);

    yield put(loadMoreChatMessagesFailure());
  }
}

function* handleGetChallenges(): SagaIterator {
  try {
    const response = yield call(api.get, CONNECT_ENDPOINTS.getChallenges);

    const challenges = response.data.data.challenges;

    yield put(getChallengesSuccess(challenges));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Failed");
    yield put(getChallengesFailure(errorMessage));
  }
}

function* handleJoinChallenge(
  action: ReturnType<typeof joinChallengeRequest>,
): SagaIterator {
  try {
    yield call(api.post, CONNECT_ENDPOINTS.joinChallenge(action.payload));

    yield put(joinChallengeSuccess(action.payload));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Failed");
    yield put(
      joinChallengeFailure({
        id: action.payload,
        error: errorMessage,
      }),
    );
  }
}

function* handleGetTodayLeaderboard(
  action: ReturnType<typeof getTodayLeaderboardRequest>,
): SagaIterator {
  try {
    const response = yield call(
      api.get,
      CONNECT_ENDPOINTS.getChallengeLeaderboard(action.payload),
    );

    yield put(getTodayLeaderboardSuccess(response.data.data));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Failed");

    yield put(getTodayLeaderboardFailure(errorMessage));
  }
}

function* handleGetAllQuizQuestions(
  action: ReturnType<typeof getQuizQuestionsRequest>,
): SagaIterator {
  try {
    const response = yield call(
      api.get,
      CONNECT_ENDPOINTS.getQuizQuestions(action.payload),
    );

    yield put(getQuizQuestionsSuccess(response.data.data));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      "Failed to load quiz questions",
    );

    yield put(getQuizQuestionsFailure(errorMessage));
  }
}

function* handleSubmitDailyGkQuiz(
  action: ReturnType<typeof submitDailyGkQuizRequest>,
): SagaIterator {
  try {
    const { quizId, answers } = action.payload;

    const response = yield call(
      api.post,
      CONNECT_ENDPOINTS.submitDailyGkQuiz(quizId),
      {
        answers,
      },
    );

    yield put(submitDailyGkQuizSuccess(response.data.data));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Falied");
    yield put(submitDailyGkQuizFailure(errorMessage));
  }
}

function* handleGetQuizResult(
  action: ReturnType<typeof getQuizResultRequest>,
): SagaIterator {
  try {
    const response = yield call(
      api.get,
      CONNECT_ENDPOINTS.getQuizResult(action.payload),
    );

    yield put(getQuizResultSuccess(response.data.data));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      "Failed to load quiz result",
    );

    yield put(getQuizResultFailure(errorMessage));
  }
}

function* handleGetTrendingTopics(): SagaIterator {
  try {
    const response = yield call(api.get, CONNECT_ENDPOINTS.getTrendingTopics);

    yield put(getTrendingTopicsSuccess(response.data.data.topics));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");

    yield put(getTrendingTopicsFailure(errorMessage));
  }
}

function* handleGetTrendingGroups(): SagaIterator {
  try {
    const response = yield call(api.get, CONNECT_ENDPOINTS.getTrendingGroups);
    yield put(getTrendingGroupsSuccess(response.data.data.groups));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");
    yield put(getTrendingGroupsFailure(errorMessage));
  }
}

function* handleJoinTrendingGroup(
  action: ReturnType<typeof joinTrendingGroupRequest>,
): SagaIterator {
  try {
    yield call(api.post, CONNECT_ENDPOINTS.joinGroup(action.payload));
    yield delay(1000);

    yield put(joinTrendingGroupSuccess(action.payload));
  } catch (error: unknown) {
    yield put(joinTrendingGroupFailure(action.payload));
  }
}

export function* connectSaga() {
  yield takeLatest(getAllPostsRequest.type, handleGetAllPosts);
  yield takeLatest(loadMorePostsRequest.type, handleLoadMorePosts);
  yield takeLatest(helpfulRequest.type, handleHelpful);
  yield takeLatest(removeHelpfulRequest.type, handleRemoveHelpful);
  yield takeLatest(saveRequest.type, handleSave);
  yield takeLatest(removeSave.type, handleRemoveSave);
  yield takeLatest(getAllCommentsRequest.type, handleGetAllComments);
  yield takeLatest(loadMoreCommentsRequest.type, handleLoadAllComments);
  yield takeLatest(likeCommentRequest.type, handleLikeComment);
  yield takeLatest(deleteLikeCommentRequest.type, handleDeleteLikeComment);
  yield takeLatest(createPostCommentRequest.type, handleCreatePoseComment);
  yield takeEvery(uploadAttachmentRequest.type, handleUploadAttachment);
  yield takeLatest(createPostRequest.type, handleCreatePost);
  yield takeLatest(hashtagSuggestionRequest.type, handleHashtagSuggestion);
  yield takeLatest(postPollVoteRequest.type, handlePostPollVote);

  //Question
  yield takeLatest(createQuestionRequest.type, handleCreateQuestions);
  yield takeLatest(getAllQuestionsRequest.type, handleGetAllQuestions);
  yield takeLatest(getQuestionDetailRequest.type, handleQuestionDetailSaga);
  yield takeLatest(loadMoreQuestionsRequest.type, handleLoadMoreQuestions);
  yield takeLatest(upvoteQuestionRequest.type, handleUpvoteQuestion);
  yield takeLatest(dislikeQuestionRequest.type, handleDislikeQuestion);
  yield takeLatest(
    createQuestionAnswerRequest.type,
    handleCreateQuestionsAnswer,
  );
  yield takeLatest(getQuestionAnswersRequest.type, handleGetQuestionAnswers);
  yield takeLatest(
    loadMoreQuestionAnswersRequest.type,
    handleLoadMoreQuestionAnswers,
  );
  yield takeLatest(answerVoteRequest.type, handleQuestionAnswerVote);
  yield takeLatest(
    deleteAnswerVoteRequest.type,
    handleDeleteQuestionAnswerVote,
  );

  yield takeLatest(acceptAnswerRequest.type, handleAcceptAnswer);

  yield takeLatest(createGroupRequest.type, handleCreateGroup);
  yield takeLatest(getAllGroupsRequest.type, handleGetAllGroups);
  yield takeLatest(loadMoreGroupsRequest.type, handleloadMoreGroups);
  yield takeLatest(updateGroupRequest.type, handleUpdateGroup);
  yield takeLatest(promoteGroupMemberRequest.type, handlePromoteGroupMember);
  yield takeLatest(joinGroupRequest.type, handleJoinGroup);
  yield takeLatest(getGroupMembersRequest.type, handleGetAllGroupMembers);
  yield takeLatest(
    loadMoreGroupMembersRequest.type,
    handleLoadMoreGroupMembers,
  );
  yield takeLatest(leaveGroupRequest, handleLeaveGroup);
  yield takeLatest(groupChatDetailRequest.type, handleGroupChatDetail);
  yield takeLatest(getAllChatMessagesRequest.type, handleGetAllChatMessages);
  yield takeLatest(getActiveGroupMembersRequest.type, handleActiveGroupMembers);
  yield takeEvery(loadMoreChatMessagesRequest.type, handleLoadMoreChatMessages);

  yield takeLatest(getChallengesRequest, handleGetChallenges);
  yield takeLatest(joinChallengeRequest.type, handleJoinChallenge);

  yield takeLatest(getTodayLeaderboardRequest.type, handleGetTodayLeaderboard);
  yield takeLatest(getQuizQuestionsRequest.type, handleGetAllQuizQuestions);
  yield takeLatest(submitDailyGkQuizRequest.type, handleSubmitDailyGkQuiz);
  yield takeLatest(getQuizResultRequest.type, handleGetQuizResult);
  yield takeLatest(getTrendingTopicsRequest.type, handleGetTrendingTopics);
  yield takeLatest(getTrendingGroupsRequest.type, handleGetTrendingGroups);
  yield takeEvery(joinTrendingGroupRequest.type, handleJoinTrendingGroup);
}

export default connectSaga;
