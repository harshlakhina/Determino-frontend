import { call, put, takeEvery, takeLatest } from "redux-saga/effects";
import {
  avatarUploadConfirmFailure,
  avatarUploadConfirmRequest,
  avatarUploadConfirmSuccess,
  avatarUploadFailure,
  avatarUploadRequest,
  avatarUploadSuccess,
  getAllPendingRequestsFailure,
  getAllPendingRequestsRequest,
  getAllPendingRequestsSuccess,
  getAllPrepmatesFailure,
  getAllPrepmatesRequest,
  getAllPrepmatesSuccess,
  getProfileFailure,
  getProfileRequest,
  getProfileSuccess,
  updateProfileFailure,
  updateProfileRequest,
  updateProfileSuccess,
} from "./slice";
import type { SagaIterator } from "redux-saga";
import { getApiErrorMessage } from "@/common/utils/apiError";
import api from "@/services/api";
import { PROFILE_ENDPOINTS } from "./endpoints";

function* handleGetProfile(): SagaIterator {
  try {
    const response = yield call(api.get, PROFILE_ENDPOINTS.profile);
    yield put(getProfileSuccess(response.data.data));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");
    yield put(getProfileFailure(errorMessage));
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
    const response = yield call(api.get, PROFILE_ENDPOINTS.getAllPrepmates);
    yield put(getAllPrepmatesSuccess(response.data.data.prepMates));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");
    yield put(getAllPrepmatesFailure(errorMessage));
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

export function* profileSaga() {
  yield takeLatest(getProfileRequest.type, handleGetProfile);
  yield takeLatest(updateProfileRequest.type, handleUpdateProfile);
  yield takeLatest(avatarUploadRequest.type, handleUploadAvatar);
  yield takeEvery(avatarUploadConfirmRequest.type, handleUploadAvatarConfirm);
  yield takeLatest(getAllPrepmatesRequest.type, handleGetAllPrepmates);
  yield takeLatest(
    getAllPendingRequestsRequest.type,
    handleGetAllPendingRequests,
  );
}

export default profileSaga;
