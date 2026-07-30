import type { AxiosResponse } from "axios";
import { call, put, select, takeLatest } from "redux-saga/effects";
import type { PayloadAction } from "@reduxjs/toolkit";

import api from "@/services/api";
import {
  checkCurrentSessionRequest,
  checkCurrentSessionSuccess,
  checkCurrentSessionFailure,
  startFocusSessionRequest,
  startFocusSessionSuccess,
  startFocusSessionFailure,
} from "./slice";
import { errorToast, successToast } from "@/common/utils/toast";
import { getApiErrorMessage } from "@/common/utils/apiError";
import { STRINGS } from "@/common/constants/string";
import { HOME_ENDPOINTS } from "./endpoints";
import type {
  FocusSessionApiResponse,
  StartFocusSessionPayload,
} from "./types";
import type { RootState } from "@/store/store";

const focusToast = STRINGS.home.focus.toast;

const selectAccessToken = (state: RootState) =>
  state.login.user?.accessToken || state.signUp.user?.accessToken;

function* handleCheckCurrentSession() {
  try {
    const token: string = yield select(selectAccessToken);
    const response: AxiosResponse<FocusSessionApiResponse> = yield call(
      api.get,
      HOME_ENDPOINTS.getCurrentSession,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    yield put(checkCurrentSessionSuccess(response.data.data));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, focusToast.fallbackError);

    yield put(checkCurrentSessionFailure(errorMessage));
  }
}

function* handleStartFocusSession(
  action: PayloadAction<StartFocusSessionPayload>,
) {
  try {
    const token: string = yield select(selectAccessToken);

    const response: AxiosResponse<FocusSessionApiResponse> = yield call(
      api.post,
      HOME_ENDPOINTS.checkoutFocusSession,
      action.payload,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    yield put(startFocusSessionSuccess(response.data.data));
    successToast(focusToast.startSuccess);
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      focusToast.fallbackError,
      focusToast.fallbackError,
    );

    yield put(startFocusSessionFailure(errorMessage));
    errorToast(errorMessage);
  }
}

export function* focusSaga() {
  yield takeLatest(checkCurrentSessionRequest.type, handleCheckCurrentSession);
  yield takeLatest(startFocusSessionRequest.type, handleStartFocusSession);
}
