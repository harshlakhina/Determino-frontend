import { call, put, takeLatest } from "redux-saga/effects";
import {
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

export function* profileSaga() {
  yield takeLatest(getProfileRequest.type, handleGetProfile);
  yield takeLatest(updateProfileRequest.type, handleUpdateProfile);
}

export default profileSaga;
