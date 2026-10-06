import { call, put, takeLatest, takeLeading } from "redux-saga/effects";
import {
  acceptConnectionFailure,
  acceptConnectionRequest,
  acceptConnectionSuccess,
  allExamsFailure,
  allExamsRequest,
  allExamsSuccess,
  getDiscoverFailure,
  getDiscoverRequest,
  getDiscoverSuccess,
  loadMoreDiscoverFailure,
  loadMoreDiscoverRequest,
  loadMoreDiscoverSuccess,
  popularExamFailure,
  popularExamRequest,
  popularExamSuccess,
  sendConnectionFailure,
  sendConnectionRequest,
  sendConnectionSuccess,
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

function* handleDiscover(
  action: ReturnType<typeof getDiscoverRequest>,
): SagaIterator {
  try {
    const params: Record<string, string> = {};

    const examId = action.payload?.examId;
    const sort = action.payload?.sort;
    const search = action.payload?.search;

    if (examId) params.examId = examId;
    if (sort) params.sort = sort;
    if (search) params.search = search;

    params.page = String(1);
    params.limit = String(10);

    const response = yield call(api.get, DISCOVER_ENDPOINTS.getDiscover, {
      params,
    });
    yield put(
      getDiscoverSuccess({
        data: response.data.data,
        totalLength: response.data.pagination.total,
      }),
    );
  } catch (error) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");
    yield put(getDiscoverFailure(errorMessage));
  }
}

function* handleLoadMoreDiscover(
  action: ReturnType<typeof loadMoreDiscoverRequest>,
): SagaIterator {
  try {
    const params: Record<string, string> = {};

    const examId = action.payload?.examId;
    const sort = action.payload?.sort;
    const search = action.payload?.search;

    if (examId) params.examId = examId;
    if (sort) params.sort = sort;
    if (search) params.search = search;

    if (action.payload?.page) params.page = String(action.payload.page);
    if (action.payload?.limit) params.limit = String(action.payload.limit);

    const response = yield call(api.get, DISCOVER_ENDPOINTS.getDiscover, {
      params,
    });

    yield put(
      loadMoreDiscoverSuccess({
        data: response.data.data,
        page: action.payload?.page ?? 1,
      }),
    );
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Wentt Wrong");
    yield put(loadMoreDiscoverFailure(errorMessage));
  }
}

function* handleAcceptConnectionRequest(
  action: ReturnType<typeof acceptConnectionRequest>,
): SagaIterator {
  try {
    yield call(
      api.patch,
      DISCOVER_ENDPOINTS.acceptConnectionRequest(action.payload),
    );

    yield put(acceptConnectionSuccess(action.payload));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");
    yield put(
      acceptConnectionFailure({ error: errorMessage, id: action.payload }),
    );
  }
}

function* handleSendConnectionRequest(
  action: ReturnType<typeof sendConnectionRequest>,
): SagaIterator {
  try {
    yield call(
      api.post,
      DISCOVER_ENDPOINTS.sendConnectionRequest(action.payload),
    );

    yield put(sendConnectionSuccess(action.payload));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");
    yield put(
      sendConnectionFailure({ error: errorMessage, id: action.payload }),
    );
  }
}

export function* discoverSaga() {
  yield takeLatest(popularExamRequest.type, handlePopularExam);
  yield takeLatest(allExamsRequest.type, handleAllExam);
  yield takeLatest(getDiscoverRequest.type, handleDiscover);
  yield takeLatest(loadMoreDiscoverRequest.type, handleLoadMoreDiscover);
  yield takeLatest(acceptConnectionRequest.type, handleAcceptConnectionRequest);
  yield takeLatest(sendConnectionRequest.type, handleSendConnectionRequest);
}
