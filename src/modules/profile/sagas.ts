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
  declineConnectionFaliure,
  declineConnectionRequest,
  declineConnectionSuccess,
  getAllFriendsFailure,
  getAllFriendsRequest,
  getAllFriendsSuccess,
  getAllPendingRequestsFailure,
  getAllPendingRequestsRequest,
  getAllPendingRequestsSuccess,
  getAllPrepmatesFailure,
  getAllPrepmatesRequest,
  getAllPrepmatesSuccess,
  getProfileFailure,
  getProfileRequest,
  getProfileSuccess,
  getPublicProfileFailure,
  getPublicProfileRequest,
  getPublicProfileSuccess,
  loadMorePrepmatesFailure,
  loadMorePrepmatesRequest,
  loadMorePrepmatesSuccess,
  removeDeclineRequest,
  removePendingRequest,
  sendConnectionRequest,
  sendConnectionRequestFailure,
  sendConnectionRequestSuccess,
  updateProfileFailure,
  updateProfileRequest,
  updateProfileSuccess,
} from "./slice";
import type { SagaIterator } from "redux-saga";
import { getApiErrorMessage } from "@/common/utils/apiError";
import api from "@/services/api";
import { PROFILE_ENDPOINTS } from "./endpoints";
import { errorToast } from "@/common/utils/toast";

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
    );

    yield put(getAllPendingRequestsSuccess(response.data.data.requests));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");
    yield put(getAllPendingRequestsFailure(errorMessage));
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
  yield takeLatest(acceptConnectionRequest.type, handleAcceptConnectionRequest);
  yield takeLatest(sendConnectionRequest.type, handleSendConnectionRequest);
  yield takeLatest(
    declineConnectionRequest.type,
    handleDeclineConnectionRequest,
  );
  yield takeLatest(getAllFriendsRequest.type, handleGetAllFriends);
}

export default profileSaga;
