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
  pauseSessionRequest,
  pauseSessionSuccess,
  pauseSessionFailure,
  resumeSessionRequest,
  resumeSessionSuccess,
  finishSessionSuccess,
  finishSessionRequest,
  resumeSessionFailure,
  finishSessionFailure,
  sessionExpired,
  analyticsRequest,
  analyticsFailure,
  analyticsSuccess,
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
import type { SagaIterator } from "redux-saga";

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
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      focusToast.fallbackError,
      focusToast.fallbackError,
    );

    yield put(startFocusSessionFailure(errorMessage));
    errorToast(errorMessage);
  }
}

function* handlePauseSession() {
  try {
    const token: string = yield select(selectAccessToken);

    const response: AxiosResponse<FocusSessionApiResponse> = yield call(
      api.patch,
      HOME_ENDPOINTS.pauseSession,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    yield put(pauseSessionSuccess(response.data.data));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, focusToast.fallbackError);

    yield put(pauseSessionFailure(errorMessage));
  }
}

function* handleResumeSession() {
  try {
    const token: string = yield select(selectAccessToken);

    const response: AxiosResponse<FocusSessionApiResponse> = yield call(
      api.patch,
      HOME_ENDPOINTS.resumeSession,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    yield put(resumeSessionSuccess(response.data.data));
  } catch (error) {
    yield put(
      resumeSessionFailure(getApiErrorMessage(error, focusToast.fallbackError)),
    );
  }
}

function* handleFinishSession(action: PayloadAction<string>) {
  try {
    const token: string = yield select(selectAccessToken);

    yield call(
      api.patch,
      HOME_ENDPOINTS.finishSession,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    yield put(finishSessionSuccess({ endType: action.payload }));
  } catch (error) {
    const errorMessage = getApiErrorMessage(error, focusToast.fallbackError);

    yield put(finishSessionFailure(errorMessage));
  }
}

function* handleSessionExpired() {
  yield put(finishSessionRequest("AUTO"));
}

function* getAnalyticsData(): SagaIterator {
  try {
    const token: string = yield select(selectAccessToken);
    const response = yield call(api.get, HOME_ENDPOINTS.analyticDashboard, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    yield put(analyticsSuccess(response.data.data));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, focusToast.fallbackError);
    yield put(analyticsFailure(errorMessage));
  }
}

export function* focusSaga() {
  yield takeLatest(checkCurrentSessionRequest.type, handleCheckCurrentSession);
  yield takeLatest(startFocusSessionRequest.type, handleStartFocusSession);
  yield takeLatest(pauseSessionRequest.type, handlePauseSession);
  yield takeLatest(resumeSessionRequest.type, handleResumeSession);
  yield takeLatest(finishSessionRequest.type, handleFinishSession);
  yield takeLatest(sessionExpired.type, handleSessionExpired);
  yield takeLatest(analyticsRequest.type, getAnalyticsData);
}
