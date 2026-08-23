import api from "@/services/api";
import { call, put, select, takeLatest } from "redux-saga/effects";
import type { RootState } from "@/store/store";
import type { AxiosResponse } from "axios";
import { ENDPOINT } from "./endpoints";
import {
  allExamFailure,
  allExamSuccess,
  allGoals,
  allGoalsError,
  getAllExamRequest,
  getAllGoalsRequest,
  getPopularExamRequest,
  onBoardingFailure,
  onBoardingRequest,
  onBoardingSuccess,
  popularExamFailure,
  popularExamSuccess,
  submitOnBoardingSteps,
} from "./slice";
import type {
  AllExamApiResponse,
  AllGoalsApiResponse,
  OnBoardingApiResponse,
  OnBoardingStepPayload,
  PopularExamApiResponse,
} from "./types";
import type { PayloadAction } from "@reduxjs/toolkit";
import { getApiErrorMessage } from "@/common/utils/apiError";
import { errorToast } from "@/common/utils/toast";
import { STRINGS } from "@/common/constants/string";

const onBoardingText = STRINGS.onBoarding;

const selectAccessToken = (state: RootState) =>
  state.login.user?.accessToken || state.signUp.user?.accessToken;

function* handleOnBoarding() {
  try {
    const token: string = yield select(selectAccessToken);

    const response: AxiosResponse<OnBoardingApiResponse> = yield call(
      api.get,
      ENDPOINT.me,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    const onBoardingData = response.data.data;

    yield put(onBoardingSuccess(onBoardingData));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      onBoardingText.fallbackError,
    );
    yield put(onBoardingFailure(errorMessage));
    errorToast(errorMessage);
  }
}

function* handleOnBoardingSteps(action: PayloadAction<OnBoardingStepPayload>) {
  try {
    const token: string = yield select(selectAccessToken);

    const response: AxiosResponse<OnBoardingApiResponse> = yield call(
      api.patch,
      ENDPOINT.updateProfile,
      action.payload,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    const onBoardingData = response.data.data;

    yield put(onBoardingSuccess(onBoardingData));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      onBoardingText.fallbackError,
    );
    yield put(onBoardingFailure(errorMessage));
    errorToast(errorMessage);
  }
}

function* handlePopularExam() {
  try {
    const token: string = yield select(selectAccessToken);

    const response: AxiosResponse<PopularExamApiResponse> = yield call(
      api.get,
      ENDPOINT.getPopularExam,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    const exams = response.data.data;

    yield put(popularExamSuccess(exams));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      onBoardingText.fallbackError,
    );

    yield put(popularExamFailure(errorMessage));
    errorToast(errorMessage);
  }
}

function* handleAllExam() {
  try {
    const token: string = yield select(selectAccessToken);

    const response: AxiosResponse<AllExamApiResponse> = yield call(
      api.get,
      ENDPOINT.getAllExam,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    const exams = response.data.data;

    yield put(allExamSuccess(exams));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      onBoardingText.fallbackError,
    );

    yield put(allExamFailure(errorMessage));
    errorToast(errorMessage);
  }
}

function* handleAllGoal() {
  try {
    const token: string = yield select(selectAccessToken);

    const response: AxiosResponse<AllGoalsApiResponse> = yield call(
      api.get,
      ENDPOINT.getAllGoals,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    const goals = response.data.data;
    yield put(allGoals(goals));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(
      error,
      onBoardingText.fallbackError,
    );

    yield put(allGoalsError(errorMessage));
    errorToast(errorMessage);
  }
}

export function* onBoardingSaga() {
  yield takeLatest(onBoardingRequest.type, handleOnBoarding);
  yield takeLatest(submitOnBoardingSteps.type, handleOnBoardingSteps);
  yield takeLatest(getPopularExamRequest.type, handlePopularExam);
  yield takeLatest(getAllExamRequest.type, handleAllExam);
  yield takeLatest(getAllGoalsRequest.type, handleAllGoal);
}

export default onBoardingSaga;
