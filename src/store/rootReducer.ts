import { combineReducers } from "@reduxjs/toolkit";
import { authReducer } from "@/modules/auth/slice";
import OnBoardingReducer from "@/modules/onBoarding/slice";
import focusReducer from "@/modules/home/slice";
import connectReducer from "@/modules/connect/slice";
import profileReducer from "@/modules/profile/slice";
import discoverReducer from "@/modules/discover/slice";
import contactReducer from "@/modules/contact/slice";
// import { persistReducer } from "redux-persist";
// import storage from "./reduxstorage";

// const authPersistConfig = {
//   key: "auth",
//   storage,
//   whitelist: ["user", "verification"],
// };
const rootReducer = combineReducers({
  // auth: persistReducer(authPersistConfig, authReducer),
  auth: authReducer,
  onBoarding: OnBoardingReducer,
  focus: focusReducer,
  connect: connectReducer,
  profile: profileReducer,
  discover: discoverReducer,
  contact: contactReducer,
});

export default rootReducer;
