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
  signUpRequest,
  signUpSuccess,
  signUpFailure,
} from "./slice";
import { errorToast, successToast } from "@/common/utils/toast";
import type {
  LoginApiResponse,
  LoginFormValues,
  SignUpApiResponse,
  SignUpFormValues,
} from "./types";
import { STRINGS } from "@/common/constants/string";
import { AUTH_ENDPOINTS } from "./endpoints";
import { getApiErrorMessage } from "@/common/utils/apiError";
import { persistor } from "@/store/store";

const loginToast = STRINGS.auth.login.toast;
const signUpToast = STRINGS.auth.signUp.toast;

export function* handleLogin(action: PayloadAction<LoginFormValues>) {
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

export function* handleSignUp(action: PayloadAction<SignUpFormValues>) {
  try {
    const response: AxiosResponse<SignUpApiResponse> = yield call(
      api.post,
      AUTH_ENDPOINTS.signUp,
      action.payload,
    );

    const signUpData = response.data.data;

    yield put(signUpSuccess(signUpData));
    successToast(signUpToast.success);
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, signUpToast.fallbackError);

    yield put(signUpFailure(errorMessage));
    errorToast(errorMessage);
  }
}

export function* logoutSaga() {
  try {
    yield call([persistor, persistor.purge]);

    yield put(logoutSuccess());
  } catch (error) {
    yield put(
      logoutFailure(
        error instanceof Error ? error.message : loginToast.logoutFailure,
      ),
    );
  }
}

export function* authSaga() {
  yield takeLatest(loginRequest.type, handleLogin);
  yield takeLatest(signUpRequest.type, handleSignUp);
  yield takeLatest(logoutRequest.type, logoutSaga);
}

export default authSaga;
