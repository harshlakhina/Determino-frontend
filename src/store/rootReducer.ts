import { combineReducers } from "@reduxjs/toolkit";
import { authReducer } from "@/modules/auth/slice";
import OnBoardingReducer from "@/modules/onBoarding/slice";
import focusReducer from "@/modules/home/slice";
import connectReducer from "@/modules/connect/slice";
import profileReducer from "@/modules/profile/slice";
import discoverReducer from "@/modules/discover/slice";

const rootReducer = combineReducers({
  auth: authReducer,
  onBoarding: OnBoardingReducer,
  focus: focusReducer,
  connect: connectReducer,
  profile: profileReducer,
  discover: discoverReducer,
});

export default rootReducer;
