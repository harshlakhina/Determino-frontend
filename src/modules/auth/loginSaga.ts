import axios, { type AxiosResponse } from "axios";
import { call, put, takeLatest } from "redux-saga/effects";
import type { PayloadAction } from "@reduxjs/toolkit";

import api from "@/services/api";
import { loginRequest, loginSuccess, loginFailure } from "./loginSlice";
import { errorToast, successToast } from "@/common/utils/toast";
import type {
  LoginApiErrorResponse,
  LoginApiResponse,
  LoginFormValues,
} from "./types";
import { STRINGS } from "@/common/constants/string";
import { AUTH_ENDPOINTS } from "./endpoints";
import { signUpRequest } from "./signUpSlice";
import { handleSignUp } from "./signUpSaga";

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
    const message = axios.isAxiosError<LoginApiErrorResponse>(error)
      ? error.response?.data?.message
      : loginToast.fallbackError;

    const errorMessage = message || loginToast.fallbackError;

    yield put(loginFailure(errorMessage));
    errorToast(errorMessage);
  }
}

export function* authSaga() {
  yield takeLatest(loginRequest.type, handleLogin);
  yield takeLatest(signUpRequest.type, handleSignUp);
}
