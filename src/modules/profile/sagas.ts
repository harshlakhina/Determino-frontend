import { call, delay, put, takeEvery, takeLatest } from "redux-saga/effects";
import {
  acceptConnectionFaliure,
  acceptConnectionRequest,
  acceptConnectionSuccess,
  avatarUploadConfirmFailure,
  avatarUploadConfirmRequest,
  avatarUploadConfirmSuccess,
  avatarUploadFailure,
  avatarUploadRequest,
  avatarUploadSuccess,
  allPostsFailure,
  allPostsSuccess,
  createPostCommentFailure,
  createPostCommentRequest,
  createPostCommentSuccess,
  declineConnectionFaliure,
  declineConnectionRequest,
  declineConnectionSuccess,
  deleteLikeCommentFailure,
  deleteLikeCommentRequest,
  dislikeQuestionFailure,
  dislikeQuestionRequest,
  dislikeQuestionSuccess,
  getAllCommentsFailure,
  getAllCommentsRequest,
  getAllCommentsSuccess,
  getAllFriendsFailure,
  getAllFriendsRequest,
  getAllFriendsSuccess,
  getAllPendingRequestsFailure,
  getAllPendingRequestsRequest,
  getAllPendingRequestsSuccess,
  getAllPostsRequest,
  getAllPrepmatesFailure,
  getAllPrepmatesRequest,
  getAllPrepmatesSuccess,
  getAllQuestionsFailure,
  getAllQuestionsRequest,
  getAllQuestionsSuccess,
  getProfileFailure,
  getProfileRequest,
  getProfileSuccess,
  getPublicPostsFailure,
  getPublicPostsRequest,
  getPublicPostsSuccess,
  getPublicProfileFailure,
  getPublicProfileRequest,
  getPublicProfileSuccess,
  getPublicQuestionsFailure,
  getPublicQuestionsRequest,
  getPublicQuestionsSuccess,
  getSavedPostsFailure,
  getSavedPostsRequest,
  getSavedPostsSuccess,
  getSavedQuestionsFailure,
  getSavedQuestionsRequest,
  getSavedQuestionsSuccess,
  helpfulFailure,
  helpfulRequest,
  helpfulSuccess,
  likeCommentFailure,
  likeCommentRequest,
  loadMoreCommentsFailure,
  loadMoreCommentsRequest,
  loadMoreCommentsSuccess,
  loadMorePostsFailure,
  loadMorePostsRequest,
  loadMorePostsSuccess,
  loadMorePrepmatesFailure,
  loadMorePrepmatesRequest,
  loadMorePrepmatesSuccess,
  loadMorePublicPostsFailure,
  loadMorePublicPostsRequest,
  loadMorePublicPostsSuccess,
  loadMorePublicQuestionsFailure,
  loadMorePublicQuestionsRequest,
  loadMorePublicQuestionsSuccess,
  loadMoreQuestionsFailure,
  loadMoreQuestionsRequest,
  loadMoreQuestionsSuccess,
  loadMoreSavedPostsFailure,
  loadMoreSavedPostsRequest,
  loadMoreSavedPostsSuccess,
  loadMoreSavedQuestionsFailure,
  loadMoreSavedQuestionsRequest,
  loadMoreSavedQuestionsSuccess,
  removeDeclineRequest,
  removeHelpfulFailure,
  removeHelpfulRequest,
  removePendingRequest,
  removeSave,
  removeSaveFailure,
  saveFailure,
  saveRequest,
  sendConnectionRequest,
  sendConnectionRequestFailure,
  sendConnectionRequestSuccess,
  updateProfileFailure,
  updateProfileRequest,
  updateProfileSuccess,
  upvoteQuestionFailure,
  upvoteQuestionRequest,
  upvoteQuestionSuccess,
  loadMorePendingRequests,
  loadMorePendingRequestsSuccess,
  loadMorePendingRequestsFailure,
  changePasswordRequest,
  changePasswordFailure,
  changePasswordSuccess,
} from "./slice";
import type { SagaIterator } from "redux-saga";
import { getApiErrorMessage } from "@/common/utils/apiError";
import api from "@/services/api";
import { PROFILE_ENDPOINTS } from "./endpoints";
import { errorToast, successToast } from "@/common/utils/toast";
import { STRINGS } from "@/common/constants/string";

function* handleGetProfile(): SagaIterator {
  try {
    const response = yield call(api.get, PROFILE_ENDPOINTS.profile);
    yield put(getProfileSuccess(response.data.data));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");
    yield put(getProfileFailure(errorMessage));
  }
}

function* handleGetPublicProfile(
  action: ReturnType<typeof getPublicProfileRequest>,
): SagaIterator {
  try {
    const response = yield call(
      api.get,
      PROFILE_ENDPOINTS.publicProfile(action.payload),
    );
    yield put(getPublicProfileSuccess(response.data.data));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");
    yield put(getPublicProfileFailure(errorMessage));
  }
}

function* handleUpdateProfile(
  action: ReturnType<typeof updateProfileRequest>,
): SagaIterator {
  console.log("payload", action.payload);
  try {
    const response = yield call(
      api.patch,
      PROFILE_ENDPOINTS.updateProfile,
      action.payload,
    );

    yield put(updateProfileSuccess(response.data.data));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");

    yield put(updateProfileFailure(errorMessage));
  }
}

function* handleUploadAvatar(
  action: ReturnType<typeof avatarUploadRequest>,
): SagaIterator {
  try {
    const response = yield call(api.post, PROFILE_ENDPOINTS.uploadAvatar, {
      mimeType: action.payload.mimeType,
      fileName: action.payload.fileName,
      fileSize: action.payload.fileSize,
    });

    yield put(avatarUploadSuccess(response.data.data));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");
    yield put(avatarUploadFailure(errorMessage));
  }
}

function* handleUploadAvatarConfirm(
  action: ReturnType<typeof avatarUploadConfirmRequest>,
): SagaIterator {
  try {
    const response = yield call(
      api.post,
      PROFILE_ENDPOINTS.uploadAvatarConfirm,
      {
        uploadId: action.payload.uploadId,
      },
    );

    yield call(api.put, action.payload.uploadUrl, action.payload.file);

    yield put(avatarUploadConfirmSuccess(response.data.data));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");
    yield put(avatarUploadConfirmFailure(errorMessage));
  }
}

function* handleGetAllPrepmates(): SagaIterator {
  try {
    const response = yield call(api.get, PROFILE_ENDPOINTS.getAllPrepmates, {
      params: {
        page: 1,
        limit: 10,
      },
    });

    const { prepMates, pagination } = response.data.data;
    yield put(
      getAllPrepmatesSuccess({
        prepmates: prepMates,
        page: pagination.page,
        hasMore: pagination.page < pagination.totalPages,
      }),
    );
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");
    yield put(getAllPrepmatesFailure(errorMessage));
  }
}

function* handleLoadMorePrepmates(
  action: ReturnType<typeof loadMorePrepmatesRequest>,
): SagaIterator {
  try {
    const response = yield call(api.get, PROFILE_ENDPOINTS.getAllPrepmates, {
      params: {
        page: action.payload.page,
        limit: action.payload.limit,
      },
    });

    const { prepMates, pagination } = response.data.data;
    yield put(
      loadMorePrepmatesSuccess({
        prepmates: prepMates,
        page: pagination.page,
        hasMore: pagination.page < pagination.totalPages,
      }),
    );
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");
    yield put(loadMorePrepmatesFailure(errorMessage));
  }
}

function* handleGetAllPendingRequests(): SagaIterator {
  try {
    const response = yield call(
      api.get,
      PROFILE_ENDPOINTS.getAllPendingRequests,
      {
        params: {
          page: 1,
          limit: 10,
        },
      },
    );

    const { pagination, requests } = response.data.data;
    yield put(
      getAllPendingRequestsSuccess({
        pendingRequests: requests,
        page: pagination.page,
        hasMore: pagination.page < pagination.totalPages,
      }),
    );
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");
    yield put(getAllPendingRequestsFailure(errorMessage));
  }
}

function* handleLoadMorePendingRequests(
  action: ReturnType<typeof loadMorePendingRequests>,
): SagaIterator {
  try {
    const response = yield call(
      api.get,
      PROFILE_ENDPOINTS.getAllPendingRequests,
      {
        params: {
          page: action.payload.page,
          limit: action.payload.limit,
        },
      },
    );
    const { pagination, requests } = response.data.data;

    yield put(
      loadMorePendingRequestsSuccess({
        pendingRequests: requests,
        page: pagination.page,
        hasMore: pagination.page < pagination.totalPages,
      }),
    );
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");
    yield put(loadMorePendingRequestsFailure(errorMessage));
  }
}

function* handleAcceptConnectionRequest(
  action: ReturnType<typeof acceptConnectionRequest>,
): SagaIterator {
  try {
    yield call(
      api.patch,
      PROFILE_ENDPOINTS.acceptConnectionRequest(action.payload),
    );

    yield put(acceptConnectionSuccess(action.payload));

    yield delay(1000);

    yield put(removePendingRequest(action.payload));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");
    yield put(
      acceptConnectionFaliure({ error: errorMessage, id: action.payload }),
    );

    errorToast("Something Went Wrong");
  }
}
function* handleSendConnectionRequest(
  action: ReturnType<typeof sendConnectionRequest>,
): SagaIterator {
  try {
    yield call(
      api.post,
      PROFILE_ENDPOINTS.sendConnectionRequest(action.payload),
    );

    yield put(sendConnectionRequestSuccess(action.payload));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");

    yield put(
      sendConnectionRequestFailure({
        error: errorMessage,
        id: action.payload,
      }),
    );

    errorToast("Something Went Wrong");
  }
}

function* handleDeclineConnectionRequest(
  action: ReturnType<typeof declineConnectionRequest>,
): SagaIterator {
  try {
    yield call(
      api.patch,
      PROFILE_ENDPOINTS.declineConnectionRequest(action.payload),
    );

    yield put(declineConnectionSuccess(action.payload));

    yield delay(1000);

    yield put(removeDeclineRequest(action.payload));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");
    yield put(
      declineConnectionFaliure({
        error: errorMessage,
        id: action.payload,
      }),
    );

    errorToast("Something Went Wrong");
  }
}

function* handleGetAllFriends(
  action: ReturnType<typeof getAllFriendsRequest>,
): SagaIterator {
  const { limit, lastActivityAt, conversationId } = action.payload;
  try {
    const response = yield call(api.get, PROFILE_ENDPOINTS.getAllFriends, {
      params: {
        limit,
        lastActivityAt,
        conversationId,
      },
    });

    yield put(
      getAllFriendsSuccess({
        data: response.data.data,
        pagination: response.data.pagination,
      }),
    );
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");
    yield put(getAllFriendsFailure(errorMessage));
  }
}

function* handleGetAllPosts(): SagaIterator {
  try {
    const response = yield call(api.get, PROFILE_ENDPOINTS.myPosts, {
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
    const response = yield call(api.get, PROFILE_ENDPOINTS.myPosts, {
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
    yield call(api.post, PROFILE_ENDPOINTS.postHelpful(action.payload), {});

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
    yield call(api.delete, PROFILE_ENDPOINTS.deleteHelpful(action.payload));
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
    yield call(api.post, PROFILE_ENDPOINTS.postSave(action.payload), {});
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
  action: ReturnType<typeof removeSave>,
): SagaIterator {
  try {
    yield call(api.delete, PROFILE_ENDPOINTS.postSave(action.payload));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.helpfulFailed,
    );
    yield put(removeSaveFailure(action.payload));
    errorToast(errorMessage);
  }
}

function* handleGetAllComments(
  action: ReturnType<typeof getAllCommentsRequest>,
): SagaIterator {
  try {
    const response = yield call(
      api.get,
      PROFILE_ENDPOINTS.getAllComments(action.payload),
      {
        params: { page: 1, limit: 10 },
      },
    );
    yield put(getAllCommentsSuccess(response.data?.data?.comments ?? []));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Failed to fetch comments");
    yield put(getAllCommentsFailure(errorMessage));
  }
}

function* handleLoadAllComments(
  action: ReturnType<typeof loadMoreCommentsRequest>,
): SagaIterator {
  try {
    const response = yield call(
      api.get,
      PROFILE_ENDPOINTS.getAllComments(action.payload.postId),
      {
        params: { page: action.payload.page, limit: action.payload.limit },
      },
    );
    yield put(loadMoreCommentsSuccess(response.data?.data?.comments ?? []));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Failed to fetch comments");
    yield put(loadMoreCommentsFailure(errorMessage));
  }
}

function* handleCreatePostComment(
  action: ReturnType<typeof createPostCommentRequest>,
): SagaIterator {
  try {
    const { id, comment } = action.payload;
    const response = yield call(api.post, PROFILE_ENDPOINTS.postComment(id), {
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
    yield call(api.post, PROFILE_ENDPOINTS.commentLike(action.payload), {});
  } catch {
    yield put(likeCommentFailure(action.payload));
  }
}

function* handleDeleteLikeComment(
  action: ReturnType<typeof deleteLikeCommentRequest>,
): SagaIterator {
  try {
    yield call(api.delete, PROFILE_ENDPOINTS.deleteCommentLike(action.payload));
  } catch {
    yield put(deleteLikeCommentFailure(action.payload));
  }
}

function* handleGetAllQuestions(): SagaIterator {
  try {
    const response = yield call(api.get, PROFILE_ENDPOINTS.myQuestions, {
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

function* handleLoadMoreQuestions(
  action: ReturnType<typeof loadMoreQuestionsRequest>,
): SagaIterator {
  try {
    const response = yield call(api.get, PROFILE_ENDPOINTS.myQuestions, {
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
    yield call(api.post, PROFILE_ENDPOINTS.postHelpful(action.payload), {});

    yield put(upvoteQuestionSuccess(action.payload));
  } catch {
    yield put(upvoteQuestionFailure(action.payload));
  }
}

function* handleDislikeQuestion(
  action: ReturnType<typeof dislikeQuestionRequest>,
): SagaIterator {
  try {
    yield call(api.delete, PROFILE_ENDPOINTS.deleteHelpful(action.payload));

    yield put(dislikeQuestionSuccess(action.payload));
  } catch {
    yield put(dislikeQuestionFailure(action.payload));
  }
}

function* handleGetSavedPosts(): SagaIterator {
  try {
    const response = yield call(api.get, PROFILE_ENDPOINTS.mySavedPosts, {
      params: { page: 1, limit: 10 },
    });
    yield put(getSavedPostsSuccess(response.data.data.posts));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.fetchPostsFailed,
    );
    yield put(getSavedPostsFailure(errorMessage));
  }
}

function* handleLoadMoreSavedPosts(
  action: ReturnType<typeof loadMoreSavedPostsRequest>,
): SagaIterator {
  try {
    const response = yield call(api.get, PROFILE_ENDPOINTS.mySavedPosts, {
      params: {
        page: action.payload.page,
        limit: action.payload.limit,
      },
    });
    yield put(loadMoreSavedPostsSuccess(response.data.data.posts));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.fetchPostsFailed,
    );
    yield put(loadMoreSavedPostsFailure(errorMessage));
    errorToast(errorMessage);
  }
}

function* handleGetSavedQuestions(): SagaIterator {
  try {
    const response = yield call(api.get, PROFILE_ENDPOINTS.mySavedQuestions, {
      params: { page: 1, limit: 10 },
    });
    yield put(getSavedQuestionsSuccess(response.data.data.questions));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.fetchQuestionsFailed,
    );
    yield put(getSavedQuestionsFailure(errorMessage));
  }
}

function* handleLoadMoreSavedQuestions(
  action: ReturnType<typeof loadMoreSavedQuestionsRequest>,
): SagaIterator {
  try {
    const response = yield call(api.get, PROFILE_ENDPOINTS.mySavedQuestions, {
      params: {
        page: action.payload.page,
        limit: action.payload.limit,
      },
    });
    yield put(loadMoreSavedQuestionsSuccess(response.data.data.questions));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.fetchQuestionsFailed,
    );
    yield put(loadMoreSavedQuestionsFailure(errorMessage));
    errorToast(errorMessage);
  }
}

function* handleGetPublicPosts(
  action: ReturnType<typeof getPublicPostsRequest>,
): SagaIterator {
  try {
    const response = yield call(
      api.get,
      PROFILE_ENDPOINTS.publicPosts(action.payload),
      {
        params: { page: 1, limit: 10 },
      },
    );
    yield put(getPublicPostsSuccess(response.data.data.posts));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.fetchPostsFailed,
    );
    yield put(getPublicPostsFailure(errorMessage));
  }
}

function* handleLoadMorePublicPosts(
  action: ReturnType<typeof loadMorePublicPostsRequest>,
): SagaIterator {
  try {
    const response = yield call(
      api.get,
      PROFILE_ENDPOINTS.publicPosts(action.payload.userId),
      {
        params: {
          page: action.payload.page,
          limit: action.payload.limit,
        },
      },
    );
    yield put(loadMorePublicPostsSuccess(response.data.data.posts));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.fetchPostsFailed,
    );
    yield put(loadMorePublicPostsFailure(errorMessage));
    errorToast(errorMessage);
  }
}

function* handleGetPublicQuestions(
  action: ReturnType<typeof getPublicQuestionsRequest>,
): SagaIterator {
  try {
    const response = yield call(
      api.get,
      PROFILE_ENDPOINTS.publicQuestions(action.payload),
      {
        params: { page: 1, limit: 10 },
      },
    );
    yield put(getPublicQuestionsSuccess(response.data.data.questions));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.fetchQuestionsFailed,
    );
    yield put(getPublicQuestionsFailure(errorMessage));
  }
}

function* handleLoadMorePublicQuestions(
  action: ReturnType<typeof loadMorePublicQuestionsRequest>,
): SagaIterator {
  try {
    const response = yield call(
      api.get,
      PROFILE_ENDPOINTS.publicQuestions(action.payload.userId),
      {
        params: {
          page: action.payload.page,
          limit: action.payload.limit,
        },
      },
    );
    yield put(loadMorePublicQuestionsSuccess(response.data.data.questions));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      STRINGS.connect.toast.fetchQuestionsFailed,
    );
    yield put(loadMorePublicQuestionsFailure(errorMessage));
    errorToast(errorMessage);
  }
}

function* handleChangePassword(
  action: ReturnType<typeof changePasswordRequest>,
): SagaIterator {
  try {
    const { oldPassword, newPassword } = action.payload;
    const response = yield call(api.post, PROFILE_ENDPOINTS.changePassword, {
      oldPassword,
      newPassword,
    });
    const { status, message } = response.data.data;

    if (status) {
      yield put(changePasswordSuccess());
      successToast(message);
    } else {
      yield put(changePasswordFailure(message));
    }
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");
    yield put(changePasswordFailure(errorMessage));
    errorToast(errorMessage);
  }
}

export function* profileSaga() {
  yield takeLatest(getProfileRequest.type, handleGetProfile);
  yield takeLatest(getPublicProfileRequest.type, handleGetPublicProfile);
  yield takeLatest(updateProfileRequest.type, handleUpdateProfile);
  yield takeLatest(avatarUploadRequest.type, handleUploadAvatar);
  yield takeEvery(avatarUploadConfirmRequest.type, handleUploadAvatarConfirm);
  yield takeLatest(getAllPrepmatesRequest.type, handleGetAllPrepmates);
  yield takeLatest(loadMorePrepmatesRequest.type, handleLoadMorePrepmates);
  yield takeLatest(
    getAllPendingRequestsRequest.type,
    handleGetAllPendingRequests,
  );
  yield takeLatest(loadMorePendingRequests, handleLoadMorePendingRequests);
  yield takeLatest(acceptConnectionRequest.type, handleAcceptConnectionRequest);
  yield takeLatest(sendConnectionRequest.type, handleSendConnectionRequest);
  yield takeLatest(
    declineConnectionRequest.type,
    handleDeclineConnectionRequest,
  );
  yield takeLatest(getAllFriendsRequest.type, handleGetAllFriends);
  yield takeLatest(getAllPostsRequest.type, handleGetAllPosts);
  yield takeLatest(loadMorePostsRequest.type, handleLoadMorePosts);
  yield takeLatest(helpfulRequest.type, handleHelpful);
  yield takeLatest(removeHelpfulRequest.type, handleRemoveHelpful);
  yield takeLatest(saveRequest.type, handleSave);
  yield takeLatest(removeSave.type, handleRemoveSave);
  yield takeLatest(getAllCommentsRequest.type, handleGetAllComments);
  yield takeLatest(loadMoreCommentsRequest.type, handleLoadAllComments);
  yield takeLatest(createPostCommentRequest.type, handleCreatePostComment);
  yield takeLatest(likeCommentRequest.type, handleLikeComment);
  yield takeLatest(deleteLikeCommentRequest.type, handleDeleteLikeComment);
  yield takeLatest(getAllQuestionsRequest.type, handleGetAllQuestions);
  yield takeLatest(loadMoreQuestionsRequest.type, handleLoadMoreQuestions);
  yield takeLatest(upvoteQuestionRequest.type, handleUpvoteQuestion);
  yield takeLatest(dislikeQuestionRequest.type, handleDislikeQuestion);
  yield takeLatest(getSavedPostsRequest.type, handleGetSavedPosts);
  yield takeLatest(loadMoreSavedPostsRequest.type, handleLoadMoreSavedPosts);
  yield takeLatest(getSavedQuestionsRequest.type, handleGetSavedQuestions);
  yield takeLatest(
    loadMoreSavedQuestionsRequest.type,
    handleLoadMoreSavedQuestions,
  );
  yield takeLatest(getPublicPostsRequest.type, handleGetPublicPosts);
  yield takeLatest(loadMorePublicPostsRequest.type, handleLoadMorePublicPosts);
  yield takeLatest(getPublicQuestionsRequest.type, handleGetPublicQuestions);
  yield takeLatest(
    loadMorePublicQuestionsRequest.type,
    handleLoadMorePublicQuestions,
  );
  yield takeLatest(changePasswordRequest.type, handleChangePassword);
}

export default profileSaga;
