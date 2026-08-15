import { call, put, select, takeLatest } from "redux-saga/effects";

import {
  getAllPostsRequest,
  allPostsSuccess,
  allPostsFailure,
  removeHelpfulRequest,
  helpfulRequest,
  helpfulFailure,
  removeHelpfulFailure,
} from "./slice";

import type { RootState } from "@/store/store";
import api from "@/services/api";
import { CONNECT_ENDPOINTS } from "./endpoints";
import type { SagaIterator } from "redux-saga";
import { getApiErrorMessage } from "@/common/utils/apiError";
import { errorToast } from "@/common/utils/toast";

const selectAccessToken = (state: RootState) =>
  state.login.user?.accessToken || state.signUp.user?.accessToken;

function* handleGetAllPosts(): SagaIterator {
  try {
    const token: string = yield select(selectAccessToken);

    const response = yield call(api.get, CONNECT_ENDPOINTS.getAllPosts, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    yield put(allPostsSuccess(response.data.data.posts));
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Failed to fetch posts");
    yield put(allPostsFailure(errorMessage));
  }
}

function* handleHelpful(
  action: ReturnType<typeof helpfulRequest>,
): SagaIterator {
  try {
    const token: string = yield select(selectAccessToken);

    yield call(
      api.post,
      CONNECT_ENDPOINTS.postHelpful(action.payload),
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
  } catch (error: unknown) {
    console.error("Helpful API failed", error);
    errorToast("Helpful API failed");
  }
}

function* handleRemoveHelpful(
  action: ReturnType<typeof removeHelpfulRequest>,
): SagaIterator {
  try {
    const token: string = yield select(selectAccessToken);

    yield call(api.delete, CONNECT_ENDPOINTS.deleteHelpful(action.payload), {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    
  } catch (error: unknown) {
    yield put(removeHelpfulFailure(action.payload));
    errorToast("Remove helpful API failed");
  }
}
export function* connectSaga() {
  yield takeLatest(getAllPostsRequest.type, handleGetAllPosts);
  yield takeLatest(helpfulRequest.type, handleHelpful);
  yield takeLatest(removeHelpfulRequest.type, handleRemoveHelpful);
}
