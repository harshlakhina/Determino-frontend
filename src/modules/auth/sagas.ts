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
  verifyEmailRequest,
  verifyEmailSuccess,
  verifyEmailFailure,
  resendVerificationRequest,
  resendVerificationSuccess,
  resendVerificationFailure,
  forgotPasswordRequest,
  forgotPasswordSuccess,
  forgotPasswordFailure,
  resetPasswordRequest,
  resetPasswordFailure,
  resetPasswordSuccess,
  googleLoginRequest,
  googleLoginSuccess,
  googleLoginFailure,
} from "./slice";

import { errorToast, successToast } from "@/common/utils/toast";

import type {
  LoginApiResponse,
  LoginFormValues,
  SignUpFinalFormValues,
  VerifyEmailFormValues,
  ResendVerificationFormValues,
  VerifyEmailApiResponse,
  SignUpApiResponse,
} from "./types";

import { STRINGS } from "@/common/constants/string";
import { AUTH_ENDPOINTS } from "./endpoints";
import { getApiErrorMessage } from "@/common/utils/apiError";
import { persistor } from "@/store/store";
import type { SagaIterator } from "redux-saga";

const loginToast = STRINGS.auth.login.toast;
const signUpToast = STRINGS.auth.signUp.toast;
const verifyEmailToast = STRINGS.auth.verifyEmail.toast;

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

export function* handleGoogleLogin(
  action: ReturnType<typeof googleLoginRequest>,
): SagaIterator {
  try {
    const response = yield call(api.post, AUTH_ENDPOINTS.googleAuthLogin, {
      idToken: action.payload,
    });

    const loginData = response.data.data;

    yield put(googleLoginSuccess(loginData));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      "Google login failed. Please try again.",
    );

    yield put(googleLoginFailure(errorMessage));
  }
}

export function* handleSignUp(action: PayloadAction<SignUpFinalFormValues>) {
  try {
    const response: AxiosResponse<SignUpApiResponse> = yield call(
      api.post,
      AUTH_ENDPOINTS.signUp,
      action.payload,
    );

    yield put(signUpSuccess(response.data.data));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, signUpToast.fallbackError);

    yield put(signUpFailure(errorMessage));
    errorToast(errorMessage);
  }
}

export function* handleVerifyEmail(
  action: PayloadAction<VerifyEmailFormValues>,
) {
  try {
    const response: AxiosResponse<VerifyEmailApiResponse> = yield call(
      api.post,
      AUTH_ENDPOINTS.verifyEmail,
      action.payload,
    );

    const userData = response.data.data;

    yield put(verifyEmailSuccess(userData));

    successToast(verifyEmailToast.success);
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      verifyEmailToast.fallbackError,
    );

    yield put(verifyEmailFailure(errorMessage));
    errorToast(errorMessage);
  }
}

export function* handleResendVerification(
  action: PayloadAction<ResendVerificationFormValues>,
) {
  try {
    yield call(api.post, AUTH_ENDPOINTS.resendVerification, action.payload);

    yield put(resendVerificationSuccess());
    successToast(verifyEmailToast.resendSuccess);
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      verifyEmailToast.resendFallbackError,
    );

    yield put(resendVerificationFailure(errorMessage));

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

export function* handleForgotPassword(
  action: ReturnType<typeof forgotPasswordRequest>,
): SagaIterator {
  try {
    yield call(api.post, AUTH_ENDPOINTS.forgotPassword, {
      email: action.payload.email,
    });

    yield put(forgotPasswordSuccess());
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Failed");
    yield put(forgotPasswordFailure(errorMessage));
  }
}

export function* handleResetPassword(
  action: ReturnType<typeof resetPasswordRequest>,
): SagaIterator {
  try {
    yield call(api.post, AUTH_ENDPOINTS.resetPassword, action.payload);
    yield put(resetPasswordSuccess());
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Unable to reset password");
    yield put(resetPasswordFailure(errorMessage));
  }
}
export function* authSaga() {
  yield takeLatest(loginRequest.type, handleLogin);
  yield takeLatest(googleLoginRequest.type, handleGoogleLogin);
  yield takeLatest(signUpRequest.type, handleSignUp);
  yield takeLatest(verifyEmailRequest.type, handleVerifyEmail);
  yield takeLatest(resendVerificationRequest.type, handleResendVerification);
  yield takeLatest(forgotPasswordRequest.type, handleForgotPassword);
  yield takeLatest(resetPasswordRequest.type, handleResetPassword);
  yield takeLatest(logoutRequest.type, logoutSaga);
}

export default authSaga;
