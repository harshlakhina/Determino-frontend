import type { PayloadAction } from "@reduxjs/toolkit";
import type {
  SignUpApiErrorResponse,
  SignUpApiResponse,
  SignUpFormValues,
} from "./types";
import api from "@/services/api";
import { AUTH_ENDPOINTS } from "./endpoints";
import type { AxiosResponse } from "axios";
import { call, put } from "redux-saga/effects";
import { signUpFailure, signUpSuccess } from "./signUpSlice";
import { errorToast, successToast } from "@/common/utils/toast";
import { STRINGS } from "@/common/constants/string";
import axios from "axios";

const signUpToast = STRINGS.auth.signUp.toast;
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
    const message = axios.isAxiosError<SignUpApiErrorResponse>(error)
      ? error.response?.data?.message
      : signUpToast.fallbackError;

    const errorMessage = message || signUpToast.fallbackError;

    yield put(signUpFailure(errorMessage));
    errorToast(errorMessage);
  }
}
