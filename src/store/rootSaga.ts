import { authSaga } from "@/modules/auth/sagas";
import { connectSaga } from "@/modules/connect/sagas";
import { contactSaga } from "@/modules/contact/sagas";
import { discoverSaga } from "@/modules/discover/sagas";
import { focusSaga } from "@/modules/home/sagas";
import { onBoardingSaga } from "@/modules/onBoarding/sagas";
import { profileSaga } from "@/modules/profile/sagas";
import { all, fork } from "redux-saga/effects";

export default function* rootSaga() {
  yield all([
    fork(authSaga),
    fork(onBoardingSaga),
    fork(focusSaga),
    fork(connectSaga),
    fork(profileSaga),
    fork(discoverSaga),
    fork(contactSaga),
  ]);
}
