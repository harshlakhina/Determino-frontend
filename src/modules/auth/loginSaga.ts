import type { AxiosResponse } from "axios";
import { call, put, takeLatest } from "redux-saga/effects";
import type { PayloadAction } from "@reduxjs/toolkit";

import api from "@/services/api";
import {
  loginRequest,
  loginSuccess,
  loginFailure,
  logoutFailure,
  logoutSuccess,
  logoutRequest,
} from "./loginSlice";
import { errorToast, successToast } from "@/common/utils/toast";
import type { LoginApiResponse, LoginFormValues } from "./types";
import { STRINGS } from "@/common/constants/string";
import { AUTH_ENDPOINTS } from "./endpoints";
import { signUpRequest } from "./signUpSlice";
import { handleSignUp } from "./signUpSaga";
import { getApiErrorMessage } from "@/common/utils/apiError";
import { persistor } from "@/store/store";

const loginToast = STRINGS.auth.login.toast;

function* handleLogin(action: PayloadAction<LoginFormValues>) {
  try {
    const response: AxiosResponse<LoginApiResponse> = yield call(
      api.post,
      AUTH_ENDPOINTS.login,
      action.payload,
    );

    const loginData = response.data.data;

    yield put(loginSuccess(loginData));
    successToast(loginToast.success);
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, loginToast.fallbackError);

    yield put(loginFailure(errorMessage));
    errorToast(errorMessage);
  }
}

function* logoutSaga() {
  try {
    yield call([persistor, persistor.purge]);

    yield put(logoutSuccess());
  } catch (error) {
    yield put(
      logoutFailure(error instanceof Error ? error.message : loginToast.logoutFailure),
    );
  }
}
export function* authSaga() {
  yield takeLatest(loginRequest.type, handleLogin);
  yield takeLatest(signUpRequest.type, handleSignUp);
  yield takeLatest(logoutRequest.type, logoutSaga);
}
