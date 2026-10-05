import { call, put, takeLatest } from "redux-saga/effects";
import {
  allExamsFailure,
  allExamsRequest,
  allExamsSuccess,
  popularExamFailure,
  popularExamRequest,
  popularExamSuccess,
} from "./slice";
import type { SagaIterator } from "redux-saga";
import { DISCOVER_ENDPOINTS } from "./endpoints";
import api from "@/services/api";
import { getApiErrorMessage } from "@/common/utils/apiError";

function* handlePopularExam(): SagaIterator {
  try {
    const response = yield call(api.get, DISCOVER_ENDPOINTS.getPopularExam);

    const exams = response.data.data;
    yield put(popularExamSuccess(exams));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");
    yield put(popularExamFailure(errorMessage));
  }
}

function* handleAllExam(): SagaIterator {
  try {
    const response = yield call(api.get, DISCOVER_ENDPOINTS.getAllExam);

    const exams = response.data.data;
    yield put(allExamsSuccess(exams));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");

    yield put(allExamsFailure(errorMessage));
  }
}
export function* discoverSaga() {
  yield takeLatest(popularExamRequest.type, handlePopularExam);
  yield takeLatest(allExamsRequest.type, handleAllExam);
}
