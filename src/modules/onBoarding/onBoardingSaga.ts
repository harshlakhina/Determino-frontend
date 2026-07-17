import api from "@/services/api";
import { call, put, select, takeLatest } from "redux-saga/effects";
import type { RootState } from "@/store/rootReducer";
import type { AxiosResponse } from "axios";
import { ENDPOINT } from "./endpoint";
import {
  onBoardingFailure,
  onBoardingRequest,
  onBoardingSuccess,
} from "./onBoardingSlice";
import type {
  OnBoardingApiErrorResponse,
  OnBoardingApiResponse,
} from "./types";
import axios from "axios";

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

export function* onBoardingSaga() {
  yield takeLatest(onBoardingRequest.type, handleOnBoarding);
}
