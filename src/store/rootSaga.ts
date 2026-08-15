import { authSaga } from "@/modules/auth/loginSaga";
import { connectSaga } from "@/modules/connect/sagas";
import { focusSaga } from "@/modules/home/sagas";
import { onBoardingSaga } from "@/modules/onBoarding/onBoardingSaga";
import { all, fork } from "redux-saga/effects";

export default function* rootSaga() {
  yield all([fork(authSaga), fork(onBoardingSaga), fork(focusSaga),fork(connectSaga)]);
}
