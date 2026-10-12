import type { AxiosResponse } from "axios";
import { call, put, takeLatest } from "redux-saga/effects";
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
import { errorToast } from "@/common/utils/toast";
import { getApiErrorMessage } from "@/common/utils/apiError";
import { STRINGS } from "@/common/constants/string";
import { HOME_ENDPOINTS } from "./endpoints";
import type {
  FocusSessionApiResponse,
  SessionEndType,
  StartFocusSessionPayload,
} from "./types";
import type { SagaIterator } from "redux-saga";
import { syncServerClock } from "./serverTime";

const focusToast = STRINGS.home.focus.toast;

function* handleCheckCurrentSession() {
  try {
    const response: AxiosResponse<FocusSessionApiResponse> = yield call(
      api.get,
      HOME_ENDPOINTS.getCurrentSession,
    );

    yield call(syncServerClock);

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
    const response: AxiosResponse<FocusSessionApiResponse> = yield call(
      api.post,
      HOME_ENDPOINTS.checkoutFocusSession,
      action.payload,
    );

    yield call(syncServerClock);

    yield put(startFocusSessionSuccess(response.data.data));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, focusToast.fallbackError);

    yield put(startFocusSessionFailure(errorMessage));
    errorToast(errorMessage);
  }
}

function* handlePauseSession() {
  try {
    const response: AxiosResponse<FocusSessionApiResponse> = yield call(
      api.patch,
      HOME_ENDPOINTS.pauseSession,
      {},
    );

    yield put(pauseSessionSuccess(response.data.data));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, focusToast.fallbackError);
    yield put(pauseSessionFailure(errorMessage));
  }
}

function* handleResumeSession() {
  try {
    const response: AxiosResponse<FocusSessionApiResponse> = yield call(
      api.patch,
      HOME_ENDPOINTS.resumeSession,
      {},
    );

    yield put(resumeSessionSuccess(response.data.data));
  } catch (error) {
    yield put(
      resumeSessionFailure(getApiErrorMessage(error, focusToast.fallbackError)),
    );
  }
}

function* handleFinishSession(action: PayloadAction<SessionEndType>) {
  try {
    yield call(api.patch, HOME_ENDPOINTS.finishSession, {});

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
    const response = yield call(api.get, HOME_ENDPOINTS.analyticDashboard);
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

export default focusSaga;
