import { call, put, takeLatest } from "redux-saga/effects";
import {
  createContactFailure,
  createContactRequest,
  createContactSuccess,
} from "./slice";
import { getApiErrorMessage } from "@/common/utils/apiError";
import api from "@/services/api";
import { CONTACT_ENDPOINTS } from "./endpoints";
import { errorToast, successToast } from "@/common/utils/toast";

function* handleCreateContact(action: ReturnType<typeof createContactRequest>) {
  try {
    yield call(api.post, CONTACT_ENDPOINTS.createContact, action.payload);
    yield put(createContactSuccess());

    successToast("Your message has been sent successfully!");
  } catch (error: unknown) {
    const errorMessage = getApiErrorMessage(error, "Something Went Wrong");
    yield put(createContactFailure(errorMessage));
    errorToast("Something Went Wrong");
  }
}
export function* contactSaga() {
  yield takeLatest(createContactRequest.type, handleCreateContact);
}
