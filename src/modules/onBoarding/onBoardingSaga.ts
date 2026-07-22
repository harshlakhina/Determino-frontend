import api from "@/services/api";
import { call, put, select, takeLatest } from "redux-saga/effects";
import type { RootState } from "@/store/rootReducer";
import type { AxiosResponse } from "axios";
import { ENDPOINT } from "./endpoint";
import {
  allExamFailure,
  allExamSuccess,
  allGoals,
  getAllExamRequest,
  getAllGoalsRequest,
  getPopularExamRequest,
  onBoardingFailure,
  onBoardingRequest,
  onBoardingSuccess,
  popularExamFailure,
  popularExamSuccess,
  submitOnBoardingSteps,
} from "./onBoardingSlice";
import type {
  AllExamApiResponse,
  OnBoardingApiErrorResponse,
  OnBoardingApiResponse,
  OnBoardingStepPayload,
  PopularExamApiResponse,
} from "./types";
import axios from "axios";
import type { PayloadAction } from "@reduxjs/toolkit";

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
    const message = axios.isAxiosError<OnBoardingApiErrorResponse>(error)
      ? error.response?.data?.message
      : "Something Went Wrong";

    const errorMessage = message || "Something Went Wrong";
    yield put(onBoardingFailure(errorMessage));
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
    const message = axios.isAxiosError<OnBoardingApiErrorResponse>(error)
      ? error.response?.data?.message
      : "Something Went Wrong";

    const errorMessage = message || "Something Went Wrong";
    yield put(onBoardingFailure(errorMessage));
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
    const message = axios.isAxiosError<OnBoardingApiErrorResponse>(error)
      ? error.response?.data?.message
      : "Something Went Wrong";

    yield put(popularExamFailure(message || "Something Went Wrong"));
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
    const message = axios.isAxiosError<OnBoardingApiErrorResponse>(error)
      ? error.response?.data?.message
      : "Something Went Wrong";

    yield put(allExamFailure(message || "Something Went Wrong"));
  }
}

function* handleAllGoal(): Generator {
  try {
    const token: string = yield select(selectAccessToken);

    const response = yield call(api.get, ENDPOINT.getAllGoals, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const goals = response.data.data;
    yield put(allGoals(goals));
  } catch (error: unknown) {
    const message = axios.isAxiosError<OnBoardingApiErrorResponse>(error)
      ? error.response?.data?.message
      : "Something Went Wrong";
    console.log("messge", message);
  }
}

export function* onBoardingSaga() {
  yield takeLatest(onBoardingRequest.type, handleOnBoarding);
  yield takeLatest(submitOnBoardingSteps.type, handleOnBoardingSteps);
  yield takeLatest(getPopularExamRequest.type, handlePopularExam);
  yield takeLatest(getAllExamRequest.type, handleAllExam);
  yield takeLatest(getAllGoalsRequest.type, handleAllGoal);
}
